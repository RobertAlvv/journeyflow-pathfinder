import { useMemo, useState } from "react";
import { ChevronDown, Flame, Leaf } from "lucide-react";
import type { Program } from "../types";

type Props = {
  program: Program;
  activeStageId: string;
  streak: number;
};

export function StickyHeader({ program, activeStageId, streak }: Props) {
  const [expanded, setExpanded] = useState(false);
  const stage = useMemo(
    () =>
      program.stages.find((s) => s.id === activeStageId) ?? program.stages[0]!,
    [program.stages, activeStageId],
  );
  const total = stage.lessons.length;
  const completed = stage.lessons.filter((l) => l.state === "completed").length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <header className="sticky top-0 z-30 bg-background/85 backdrop-blur-md">
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 pt-4">
        <div className="flex items-center gap-2">
          <Leaf className="h-4 w-4 text-olive" />
          <span className="font-display text-lg tracking-[0.35em] text-foreground">
            {program.brand}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <Flame className="h-4 w-4 text-ember" />
            <div className="leading-none">
              <p className="text-sm font-semibold text-foreground">{streak}</p>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                racha
              </p>
            </div>
          </div>
          <div className="h-9 w-9 overflow-hidden rounded-full bg-secondary ring-2 ring-background">
            <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[oklch(0.75_0.06_60)] to-[oklch(0.55_0.06_40)] text-xs font-semibold text-primary-foreground">
              MC
            </div>
          </div>
        </div>
      </div>

      {/* Context strip */}
      <div className="mx-4 mt-3 mb-2 rounded-2xl bg-card/90 p-3 shadow-[var(--shadow-soft)] ring-1 ring-border/60">
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-secondary">
            <Leaf className="h-5 w-5 text-olive" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ember">
              Etapa activa
            </p>
            <p className="truncate font-display text-lg italic leading-tight text-foreground">
              {stage.name}
            </p>
            <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
              {stage.weeksLabel} · {completed} de {total} clases completadas
            </p>
          </div>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-label="Ver progreso"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted-foreground transition-transform"
            style={{ transform: expanded ? "rotate(180deg)" : "none" }}
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-3">
          <div className="flex items-baseline justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ember">
              Progreso de etapa
            </p>
            <p className="font-display text-base italic text-foreground">
              {percent}%
            </p>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-olive transition-[width] duration-500 ease-out"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}