import { useMemo, useRef, useState } from "react";
import { program } from "../data/program.mock";
import {
  completedDetails,
  paymentStates,
  streakStates,
  type CompletedClassDetail,
} from "../data/journey.mock";
import { buildJourneyNodes } from "../lib/buildJourneyNodes";
import { useActiveStage } from "../lib/useActiveStage";
import { StickyHeader } from "./StickyHeader";
import { Journey } from "./Journey";
import { BottomNav } from "./BottomNav";
import { ClassDetailSheet } from "@/components/journey/ClassDetailSheet";
import { PaymentBanner } from "@/components/payment/PaymentBanner";
import { PaymentBlockedView } from "@/components/payment/PaymentBlockedView";
import { StreakChip } from "@/components/streak/StreakChip";
import { StreakToast } from "@/components/streak/StreakToast";
import { StreakModal } from "@/components/streak/StreakModal";

type PaymentKey = keyof typeof paymentStates;
type StreakKey = keyof typeof streakStates;

export function PensumScreen() {
  const nodes = useMemo(() => buildJourneyNodes(program), []);
  const { activeStageId, register } = useActiveStage(nodes);

  const [paymentKey, setPaymentKey] = useState<PaymentKey>("upcoming_far");
  const [streakKey, setStreakKey] = useState<StreakKey>("building");
  const [detail, setDetail] = useState<CompletedClassDetail | null>(null);
  const [toast, setToast] = useState(false);
  const [modal, setModal] = useState(false);

  const payment = paymentStates[paymentKey];
  const streak = streakStates[streakKey];
  const isOverdue = payment.status === "overdue";

  const currentCardRef = useRef<HTMLDivElement>(null);
  const scrollToCurrent = () => {
    const el = document.querySelector<HTMLElement>('[data-state="current"]');
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleCompletedTap = (nodeId: string) => {
    const d = completedDetails[nodeId];
    if (d) setDetail(d);
  };

  const activeStage = program.stages.find((s) => s.id === activeStageId) ?? program.stages[0]!;
  const totalCompleted = program.stages.reduce(
    (acc, s) => acc + s.lessons.filter((l) => l.state === "completed").length,
    0,
  );

  return (
    <div className="relative mx-auto flex min-h-screen max-w-md flex-col bg-background">
      {/* Sticky header — always visible, streak chip overridden in overdue mode */}
      <div className="relative">
        <StickyHeader
          program={program}
          activeStageId={activeStageId}
          streak={streak.streakDays}
        />
        {/* Overlay our contextual StreakChip on top of the default one */}
        <div className="pointer-events-auto absolute right-[68px] top-[92px] flex items-center justify-end">
          <StreakChip
            streakDays={streak.streakDays}
            nextClassIn={streak.nextClassIn}
            confirmed={streak.confirmed}
            broken={streak.broken}
            onAtRiskTap={scrollToCurrent}
            frozen={isOverdue}
          />
        </div>
      </div>

      {/* Payment banner — only visible when upcoming */}
      {payment.status === "upcoming" && (
        <PaymentBanner
          daysUntilDue={payment.daysUntilDue}
          onRegularize={() => {
            /* stub */
          }}
        />
      )}

      <main className="relative flex-1 px-3 pb-10 pt-4">
        {isOverdue ? (
          <PaymentBlockedView
            completedCount={totalCompleted}
            currentStageName={activeStage.name}
          />
        ) : (
          <>
            <div ref={currentCardRef}>
              <Journey
                nodes={nodes}
                registerNode={register}
                program={program}
                onCompletedTap={handleCompletedTap}
              />
            </div>
            <p className="mt-10 text-center text-[10px] font-semibold uppercase tracking-[0.28em] text-muted-foreground/70">
              Fin del camino visible
            </p>
          </>
        )}
      </main>

      <BottomNav />

      {/* Bottom sheet — completed class detail */}
      <ClassDetailSheet detail={detail} onClose={() => setDetail(null)} />

      {/* Streak milestones */}
      <StreakToast show={toast} onDone={() => setToast(false)} />
      <StreakModal open={modal} onClose={() => setModal(false)} />

      {/* Preview switcher — dev-only affordance to inspect states */}
      <PreviewPanel
        paymentKey={paymentKey}
        setPaymentKey={setPaymentKey}
        streakKey={streakKey}
        setStreakKey={setStreakKey}
        onToast={() => setToast(true)}
        onModal={() => setModal(true)}
      />
    </div>
  );
}

function PreviewPanel({
  paymentKey,
  setPaymentKey,
  streakKey,
  setStreakKey,
  onToast,
  onModal,
}: {
  paymentKey: PaymentKey;
  setPaymentKey: (k: PaymentKey) => void;
  streakKey: StreakKey;
  setStreakKey: (k: StreakKey) => void;
  onToast: () => void;
  onModal: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-20 right-3 z-40">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-full bg-surface-dark px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-surface-dark-foreground shadow-[var(--shadow-soft)]"
        >
          Preview
        </button>
      ) : (
        <div className="w-56 rounded-2xl bg-surface-dark p-3 text-surface-dark-foreground shadow-[var(--shadow-lifted)]">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-surface-dark-muted">
              Estados
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-[10px] uppercase tracking-[0.18em] text-surface-dark-muted"
            >
              Cerrar
            </button>
          </div>
          <label className="mt-3 block text-[10px] uppercase tracking-[0.18em] text-surface-dark-muted">
            Pago
          </label>
          <select
            value={paymentKey}
            onChange={(e) => setPaymentKey(e.target.value as PaymentKey)}
            className="mt-1 w-full rounded-lg bg-white/10 px-2 py-1.5 text-[12px]"
          >
            <option value="current">current</option>
            <option value="upcoming_far">upcoming · 6 días</option>
            <option value="upcoming_soon">upcoming · 1 día</option>
            <option value="overdue">overdue</option>
          </select>
          <label className="mt-3 block text-[10px] uppercase tracking-[0.18em] text-surface-dark-muted">
            Racha
          </label>
          <select
            value={streakKey}
            onChange={(e) => setStreakKey(e.target.value as StreakKey)}
            className="mt-1 w-full rounded-lg bg-white/10 px-2 py-1.5 text-[12px]"
          >
            <option value="hidden">hidden</option>
            <option value="growing">growing</option>
            <option value="building">building</option>
            <option value="strong">strong</option>
            <option value="exceptional">exceptional</option>
            <option value="at_risk">at_risk</option>
            <option value="broken">broken</option>
          </select>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onToast}
              className="rounded-full bg-white/10 px-2 py-1.5 text-[10px] uppercase tracking-[0.18em]"
            >
              Toast 5
            </button>
            <button
              type="button"
              onClick={onModal}
              className="rounded-full bg-gold px-2 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground"
            >
              Modal 10
            </button>
          </div>
        </div>
      )}
    </div>
  );
}