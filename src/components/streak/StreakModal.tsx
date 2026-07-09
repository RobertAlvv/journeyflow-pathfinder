import { Flame } from "lucide-react";

type Props = { open: boolean; onClose: () => void };

/**
 * Celebratory modal for the 10-class streak milestone.
 * The single justified modal in this scope.
 */
export function StreakModal({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[55] grid place-items-center bg-black/50 px-6">
      <div className="relative w-full max-w-sm overflow-hidden rounded-[28px] bg-background px-8 py-10 text-center shadow-[var(--shadow-lifted)]">
        <span
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full border border-gold-soft/60"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -left-10 -bottom-10 h-32 w-32 rounded-full border border-gold-soft/40"
        />

        <div className="relative mx-auto grid h-20 w-20 place-items-center rounded-full bg-gold-soft ring-4 ring-gold-soft/40">
          <Flame className="h-8 w-8 text-gold" strokeWidth={1.5} fill="currentColor" />
        </div>

        <p className="relative mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-olive-soft">
          Hito alcanzado
        </p>
        <h3 className="relative mt-2 font-display text-[28px] italic leading-tight text-foreground">
          10 clases consecutivas
        </h3>
        <p className="relative mt-3 text-[13px] leading-relaxed text-muted-foreground">
          El hábito ya se siente parte de tu semana. Sigue así.
        </p>

        <button
          type="button"
          onClick={onClose}
          className="relative mt-8 w-full rounded-full bg-gold px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-foreground transition-transform active:scale-[0.99]"
        >
          Seguir
        </button>
      </div>
    </div>
  );
}