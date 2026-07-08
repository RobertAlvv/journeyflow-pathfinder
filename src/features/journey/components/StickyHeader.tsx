import { useMemo } from "react";
import { BookOpen, Calendar, Flame } from "lucide-react";
import type { Program } from "../types";

type Props = {
  program: Program;
  activeStageId: string;
  streak: number;
};

export function StickyHeader({ program, activeStageId, streak }: Props) {
  const stage = useMemo(
    () =>
      program.stages.find((s) => s.id === activeStageId) ?? program.stages[0]!,
    [program.stages, activeStageId],
  );
  const total = stage.lessons.length;
  const completed = stage.lessons.filter((l) => l.state === "completed").length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  const remaining = Math.max(0, total - completed);
  const stageShort = stage.name.split(" ")[0] ?? stage.name;
  const remainingLabel =
    remaining === 0
      ? `Etapa ${stageShort} completada`
      : `Te ${remaining === 1 ? "falta 1 clase" : `faltan ${remaining} clases`} para completar ${stageShort}`;

  // Streak tiers — the flame fills as consistency grows.
  // 0-2 outline · 3-6 warm · 7-13 saturated · 14-29 gold · 30+ deep gold
  const flameFill =
    streak >= 30
      ? "oklch(0.75 0.15 78)"
      : streak >= 14
        ? "var(--gold)"
        : streak >= 7
          ? "var(--state-amber)"
          : streak >= 3
            ? "oklch(0.82 0.09 78 / 0.7)"
            : "transparent";

  return (
    <header className="sticky top-0 z-30 bg-background/85 backdrop-blur-md">
      {/* Top bar — mirrors "Hoy se baila, Elena" hero row */}
      <div className="px-6 pt-6">
        <div className="flex items-start justify-between gap-4">
          <h1 className="font-display text-3xl italic leading-[1.05] text-foreground">
            Tu camino
          </h1>
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold-soft text-[12px] font-semibold text-foreground/80 ring-1 ring-border/50">
            EM
          </div>
        </div>

        {/* Info chips — same family as "12 días · 5 prácticas" */}
        <div className="mt-3 flex items-center justify-end gap-2">
          <StreakChip streak={streak} flameFill={flameFill} />
          <Chip
            icon={<BookOpen className="h-3.5 w-3.5" />}
            value={completed}
            label={`de ${total} clases`}
            tone="neutral"
          />
        </div>
      </div>

      {/* Context strip */}
      <div className="mx-5 mt-4 mb-3 rounded-3xl bg-card p-5 shadow-[var(--shadow-soft)]">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-olive-soft">
              Etapa activa
            </p>
            <p className="mt-1 truncate font-display text-2xl italic leading-tight text-foreground">
              {stage.name}
            </p>
          </div>
          <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground/70">
            <Flame className="h-3 w-3" />
            en curso
          </span>
        </div>

        <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
          {stage.weeksLabel} · {completed} de {total} clases completadas.
        </p>

        <div className="mt-4">
          <div className="relative h-[3px] w-full overflow-visible rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-olive transition-[width] duration-500 ease-out"
              style={{ width: `${percent}%` }}
            />
            {percent > 0 && percent < 100 && (
              <span
                aria-hidden
                className="ceres-dot-glide absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_0_3px_oklch(0.75_0.11_82/0.18)]"
                style={{ left: `${percent}%` }}
              />
            )}
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <p className="text-[12px] italic text-muted-foreground">
              {remainingLabel}
            </p>
            <p className="text-[13px] font-medium text-foreground/80">{percent}%</p>
          </div>
        </div>
      </div>
    </header>
  );
}

function StreakChip({
  streak,
  flameFill,
}: {
  streak: number;
  flameFill: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft/70 px-3 py-1.5 text-[12px] text-foreground/85">
      <span className="relative grid place-items-center">
        <Flame
          className="ceres-flame-pulse h-3.5 w-3.5"
          strokeWidth={1.75}
          fill={flameFill}
          color="var(--olive)"
        />
      </span>
      <span className="font-semibold">{streak}</span>
      <span className="text-foreground/60">días</span>
    </span>
  );
}

function Chip({
  icon,
  value,
  label,
  tone,
}: {
  icon: React.ReactNode;
  value: number | string;
  label: string;
  tone: "gold" | "neutral";
}) {
  const base =
    "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px]";
  const toneClass =
    tone === "gold"
      ? "bg-gold-soft/70 text-foreground/85"
      : "bg-secondary text-foreground/75";
  return (
    <span className={`${base} ${toneClass}`}>
      <span className="text-foreground/60">{icon}</span>
      <span className="font-semibold">{value}</span>
      <span className="text-foreground/60">{label}</span>
    </span>
  );
}