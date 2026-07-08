import { memo } from "react";
import { Sparkles } from "lucide-react";
import { useConfetti } from "../lib/useConfetti";

type Props = {
  stageName: string;
  nextStageName?: string;
  lessonsCount: number;
  weeksLabel: string;
};

function StageMilestoneCardImpl({
  stageName,
  nextStageName,
  lessonsCount,
  weeksLabel,
}: Props) {
  const stageShort = stageName.split(" ")[0] ?? stageName;
  const nextShort = nextStageName?.split(" ")[0] ?? nextStageName;
  const confetti = useConfetti(14, stageShort.length + 3);

  return (
    <article
      className="relative w-full overflow-hidden rounded-[28px] px-7 py-8 text-foreground"
      style={{
        background:
          "linear-gradient(160deg, var(--state-gold-bright) 0%, var(--gold-soft) 100%)",
      }}
    >
      {/* Decorative arcs */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full border border-foreground/[0.08]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 rounded-full border border-foreground/[0.05]"
      />

      {/* Confetti — contained, one-off feel */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {confetti.map((p) => (
          <span
            key={p.id}
            className="ceres-confetti absolute top-2 block rounded-[1px]"
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size + 2,
              background: p.color,
              ["--tx" as string]: `${p.tx}px`,
              ["--ty" as string]: `${p.ty}px`,
              ["--tr" as string]: `${p.tr}deg`,
              ["--dur" as string]: `${p.dur}ms`,
              animationDelay: `${p.delay}ms`,
            }}
          />
        ))}
      </span>

      <p className="relative inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-olive">
        <Sparkles className="h-3 w-3" strokeWidth={2} />
        Hito alcanzado
      </p>

      <h3 className="relative mt-3 font-display text-[30px] italic leading-[1.02] text-foreground">
        {stageShort} completada
      </h3>

      <p className="relative mt-2 text-[13px] text-foreground/70">
        {lessonsCount} clases · {weeksLabel}
      </p>

      {nextShort && (
        <div className="relative mt-6 border-t border-foreground/15 pt-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-olive/80">
            Siguiente etapa
          </p>
          <p className="mt-1.5 font-display text-[18px] italic text-foreground">
            {nextShort} te espera
          </p>
        </div>
      )}

      <button
        type="button"
        className="relative mt-7 w-full rounded-full bg-surface-dark px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-surface-dark-foreground transition-transform active:scale-[0.99]"
      >
        {nextShort ? `Comenzar ${nextShort}` : "Ver mi camino"}
      </button>
    </article>
  );
}

export const StageMilestoneCard = memo(StageMilestoneCardImpl);