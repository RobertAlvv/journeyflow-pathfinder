import { forwardRef, memo } from "react";
import { Calendar, Check, Lock } from "lucide-react";
import type { JourneyNode } from "../types";
import { CurrentLessonCard } from "./CurrentLessonCard";

type Props = {
  node: JourneyNode;
  x: number; // px, node center
  y: number; // px, node center
};

const NODE_SIZE = 60;
const CURRENT_SIZE = 80;

const JourneyNodeItemImpl = forwardRef<HTMLDivElement, Props>(function JourneyNodeItem(
  { node, x, y },
  ref,
) {
  const size = node.state === "current" ? CURRENT_SIZE : NODE_SIZE;
  const stackOnLeft = node.lane === "right"; // labels go to the opposite side
  const isCurrent = node.state === "current";

  return (
    <div
      ref={ref}
      data-node-id={node.id}
      data-stage-id={node.stageId}
      data-state={node.state}
      className="absolute"
      style={{
        left: x,
        top: y,
        transform: "translate(-50%, -50%)",
      }}
    >
      {/* Node marker */}
      <div
        className="relative grid place-items-center rounded-full"
        style={{ width: size, height: size }}
      >
        {node.state === "current" && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full"
            style={{ boxShadow: "var(--shadow-glow)" }}
          />
        )}
        <div
          className={
            node.state === "completed"
              ? "grid h-full w-full place-items-center rounded-full bg-olive text-primary-foreground shadow-[var(--shadow-soft)] ring-4 ring-gold-soft/40"
              : node.state === "current"
                ? "grid h-full w-full place-items-center rounded-full bg-gradient-to-br from-[oklch(0.9_0.14_85)] to-[oklch(0.72_0.15_75)] text-foreground font-display text-2xl font-semibold shadow-[var(--shadow-lifted)] ring-2 ring-gold"
                : "grid h-full w-full place-items-center rounded-full bg-locked text-locked-foreground shadow-[var(--shadow-soft)] ring-2 ring-border/60"
          }
        >
          {node.state === "completed" && <Check className="h-6 w-6" strokeWidth={3} />}
          {node.state === "current" && <span>{node.lesson.index}</span>}
          {node.state === "locked" && <Lock className="h-5 w-5" />}
        </div>
      </div>

      {/* Side content */}
      {isCurrent ? (
        <div
          className="absolute left-1/2 top-full mt-3 w-[15rem] -translate-x-1/2"
        >
          <CurrentLessonCard lesson={node.lesson} />
        </div>
      ) : (
        <div
          className="absolute top-1/2 -translate-y-1/2"
          style={
            stackOnLeft
              ? { right: `calc(100% + 12px)` }
              : { left: `calc(100% + 12px)` }
          }
        >
          <div
            className={
              stackOnLeft ? "min-w-[9rem] text-right" : "min-w-[9rem] text-left"
            }
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Clase {node.lesson.index}
            </p>
            <p className="mt-0.5 text-[13px] font-semibold leading-tight text-foreground">
              {node.lesson.title}
            </p>
            <p
              className={
                "mt-1 inline-flex items-center gap-1 text-[11px] " +
                (node.state === "completed"
                  ? "text-olive-soft"
                  : "text-muted-foreground")
              }
            >
              <Calendar className="h-3 w-3" />
              {node.state === "completed" ? "Completada" : "Bloqueada"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
});

export const JourneyNodeItem = memo(JourneyNodeItemImpl);