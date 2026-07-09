import { useState } from "react";
import { Check, Lock } from "lucide-react";

type BaseProps = { index: number; title: string };
type CompletedProps = BaseProps & { variant: "completed"; onOpen: () => void };
type ActiveProps = BaseProps & { variant: "active" };
type LockedProps = BaseProps & { variant: "locked"; teaser?: string };

export type JourneyNodeProps = CompletedProps | ActiveProps | LockedProps;

/**
 * Presentational variant switcher for a journey node — completed | active | locked.
 */
export function JourneyNode(props: JourneyNodeProps) {
  if (props.variant === "completed") return <CompletedNode {...props} />;
  if (props.variant === "locked") return <LockedNode {...props} />;
  return <ActiveNode {...props} />;
}

function CompletedNode({ index, title, onOpen }: CompletedProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Ver detalle de la clase ${index}: ${title}`}
      className="group flex flex-col items-center gap-2 transition-transform active:scale-[0.97]"
    >
      <span className="grid h-11 w-11 place-items-center rounded-full bg-olive text-surface-dark-foreground ring-1 ring-border/50">
        <Check className="h-4 w-4" strokeWidth={2.5} />
      </span>
      <span className="max-w-[9rem] text-center text-[12px] leading-tight text-foreground/85">
        {title}
      </span>
    </button>
  );
}

function ActiveNode({ index }: ActiveProps) {
  return (
    <span className="relative grid h-14 w-14 place-items-center rounded-full bg-gold-soft font-display text-lg font-semibold text-foreground/85 ring-1 ring-gold">
      <span aria-hidden className="pointer-events-none absolute -inset-1.5 rounded-full ring-1 ring-gold-soft/60" />
      {index}
    </span>
  );
}

function LockedNode({ index, title, teaser }: LockedProps) {
  const [tip, setTip] = useState(false);
  return (
    <div className="relative flex flex-col items-center gap-2">
      <button
        type="button"
        aria-label={`Clase ${index} bloqueada`}
        onClick={() => {
          setTip(true);
          window.setTimeout(() => setTip(false), 1800);
        }}
        className="grid h-11 w-11 place-items-center rounded-full bg-locked text-locked-foreground"
        style={{ border: "1.5px dashed var(--olive-soft)" }}
      >
        <Lock className="h-3.5 w-3.5" strokeWidth={1.75} />
      </button>
      <span className="max-w-[9rem] text-center text-[12px] leading-tight text-foreground/50">
        {title}
      </span>
      {teaser && (
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground/80">
          <span className="text-olive-soft/80">Aprenderás · </span>
          <span className="normal-case tracking-normal text-foreground/55">{teaser}</span>
        </span>
      )}
      {tip && (
        <div
          role="tooltip"
          className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-surface-dark px-3 py-1.5 text-[11px] text-surface-dark-foreground shadow-[var(--shadow-soft)]"
        >
          Se desbloquea al completar la clase anterior
        </div>
      )}
    </div>
  );
}