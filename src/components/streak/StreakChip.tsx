import { Flame } from "lucide-react";

type Props = {
  streakDays: number;
  nextClassIn: number;
  confirmed: boolean;
  broken: boolean;
  onAtRiskTap?: () => void;
  frozen?: boolean;
};

type Variant =
  | "hidden"
  | "growing"
  | "building"
  | "strong"
  | "exceptional"
  | "at_risk"
  | "broken"
  | "frozen";

function resolveVariant(p: Omit<Props, "onAtRiskTap" | "frozen">): Variant {
  if (p.broken) return "broken";
  if (p.streakDays === 0) return "hidden";
  if (!p.confirmed && p.nextClassIn < 24) return "at_risk";
  if (p.streakDays >= 14) return "exceptional";
  if (p.streakDays >= 7) return "strong";
  if (p.streakDays >= 3) return "building";
  return "growing";
}

export function StreakChip(props: Props) {
  const { onAtRiskTap, frozen, ...rest } = props;
  const variant: Variant = frozen ? "frozen" : resolveVariant(rest);

  if (variant === "hidden") {
    return <span className="text-[11px] italic text-muted-foreground/80">Comienza tu racha</span>;
  }

  if (variant === "broken") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-[11px] text-foreground/60">
        <Flame className="h-3.5 w-3.5" strokeWidth={1.5} color="var(--muted-foreground)" />
        <span>Retomemos · Nueva racha comienza en tu próxima clase</span>
      </span>
    );
  }

  if (variant === "at_risk") {
    return (
      <button
        type="button"
        onClick={onAtRiskTap}
        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium transition-transform active:scale-[0.98]"
        style={{ background: "oklch(0.62 0.12 42 / 0.14)", color: "var(--state-clay)" }}
      >
        <Flame className="h-3.5 w-3.5" strokeWidth={1.75} fill="currentColor" />
        <span>Tu racha depende de mañana</span>
      </button>
    );
  }

  if (variant === "frozen") {
    return (
      <span className="inline-flex flex-col items-end">
        <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground/80">
          Racha en pausa
        </span>
        <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-[12px] text-foreground/60">
          <Flame className="h-3.5 w-3.5" strokeWidth={1.5} color="var(--muted-foreground)" />
          <span className="font-semibold">{props.streakDays}</span>
          <span>días</span>
        </span>
      </span>
    );
  }

  const spec =
    variant === "exceptional"
      ? {
          fill: "var(--gold)",
          className:
            "bg-gold-soft/70 text-foreground/85 shadow-[0_0_0_4px_oklch(0.75_0.11_82/0.15)] streak-halo",
          animate: "",
        }
      : variant === "strong"
        ? {
            fill: "var(--state-amber)",
            className: "bg-gold-soft/60 text-foreground/85",
            animate: "streak-flame-loop",
          }
        : variant === "building"
          ? {
              fill: "oklch(0.82 0.09 78 / 0.7)",
              className: "bg-gold-soft/50 text-foreground/85",
              animate: "",
            }
          : {
              fill: "transparent",
              className: "bg-secondary text-foreground/75",
              animate: "",
            };

  const milestone3 = props.streakDays === 3 ? "streak-milestone-3" : "";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] ${spec.className} ${milestone3}`}
    >
      <Flame
        className={`h-3.5 w-3.5 ${spec.animate}`}
        strokeWidth={1.75}
        fill={spec.fill}
        color="var(--olive)"
      />
      <span className="font-semibold">{props.streakDays}</span>
      <span className="text-foreground/60">días</span>
    </span>
  );
}
