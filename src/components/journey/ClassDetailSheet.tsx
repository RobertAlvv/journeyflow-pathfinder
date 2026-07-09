import { useState } from "react";
import { Check, X, MinusCircle, Play, Headphones, FileText, ArrowRight } from "lucide-react";
import { BottomSheet } from "./BottomSheet";
import { MediaPlayer } from "./MediaPlayer";
import type { CompletedClassDetail, ClassResource } from "@/features/journey/data/journey.mock";

type Props = {
  detail: CompletedClassDetail | null;
  onClose: () => void;
};

export function ClassDetailSheet({ detail, onClose }: Props) {
  const [playing, setPlaying] = useState<ClassResource | null>(null);
  const open = !!detail;

  return (
    <>
      <BottomSheet open={open} onClose={onClose} ariaLabel="Detalle de la clase">
        {detail && (
          <div className="px-6 pb-10">
            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-olive-soft">
              Clase {detail.index} · {detail.stageLabel} · {detail.dateLabel}
            </p>

            <h2 className="mt-3 font-display text-[28px] italic leading-[1.05] text-foreground">
              {detail.title}
            </h2>

            <AttendanceRow value={detail.attendance} />

            <div className="mt-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-border" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                Recursos del profesor
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <div className="mt-4">
              {detail.resources.length === 0 ? (
                <p className="text-[13px] italic text-muted-foreground">
                  Tu profesor no dejó recursos para esta clase.
                </p>
              ) : (
                <ul className="space-y-2">
                  {detail.resources.map((r) => (
                    <li key={r.id} className="flex items-center gap-3 rounded-2xl bg-card px-3 py-3">
                      <ResourceIcon kind={r.kind} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] text-foreground/90">{r.title}</p>
                        <p className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground/80">
                          {r.duration}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPlaying(r)}
                        className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground/80 transition-transform active:scale-[0.98]"
                      >
                        Ver
                        <ArrowRight className="h-3 w-3" strokeWidth={2} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-olive-soft">
                Notas de tu profesor
              </p>
              {detail.teacherNotes ? (
                <div className="mt-3 border-l-2 border-gold pl-4">
                  <p className="font-display text-[16px] italic leading-relaxed text-foreground/90">
                    {detail.teacherNotes}
                  </p>
                  <p className="mt-3 text-[12px] uppercase tracking-[0.18em] text-muted-foreground">
                    — {detail.teacherName}
                  </p>
                </div>
              ) : (
                <p className="mt-2 text-[13px] italic text-muted-foreground">
                  Tu profesor no dejó notas para esta clase.
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-10 w-full rounded-full bg-secondary px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-foreground/75 transition-transform active:scale-[0.99]"
            >
              Volver al camino
            </button>
          </div>
        )}
      </BottomSheet>

      <MediaPlayer resource={playing} onClose={() => setPlaying(null)} />
    </>
  );
}

function AttendanceRow({ value }: { value: CompletedClassDetail["attendance"] }) {
  const spec =
    value === "asistida"
      ? { label: "Asistida", Icon: Check, tone: "text-olive", bg: "bg-olive/10" }
      : value === "falto"
        ? {
            label: "Faltó",
            Icon: X,
            tone: "text-[color:var(--state-clay)]",
            bg: "bg-[oklch(0.62_0.12_42/0.12)]",
          }
        : { label: "Justificada", Icon: MinusCircle, tone: "text-muted-foreground", bg: "bg-secondary" };
  const { Icon } = spec;
  return (
    <div
      className={`mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] ${spec.bg} ${spec.tone}`}
    >
      <Icon className="h-3.5 w-3.5" strokeWidth={2} />
      {spec.label}
    </div>
  );
}

function ResourceIcon({ kind }: { kind: ClassResource["kind"] }) {
  const Icon = kind === "video" ? Play : kind === "audio" ? Headphones : FileText;
  return (
    <span className="grid h-9 w-9 place-items-center rounded-full bg-gold-soft/60 text-olive">
      <Icon className="h-4 w-4" strokeWidth={1.75} />
    </span>
  );
}