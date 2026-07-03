import { forwardRef, memo } from "react";
import { Check, Lock } from "lucide-react";
import type { JourneyNode } from "../types";
import { CurrentLessonCard } from "./CurrentLessonCard";

type Props = {
  node: JourneyNode;
  x: number; // px, node center
  y: number; // px, node center
};

const NODE_SIZE = 44;
const CURRENT_SIZE = 56;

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
        {isCurrent && (
          <>
            {/* Elegant halo — soft breathing ring around the active node */}
            <span
              aria-hidden
              className="pointer-events-none absolute -inset-3 rounded-full bg-gold/15 blur-md"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -inset-1.5 rounded-full ring-1 ring-gold-soft/70 animate-[pulse_2.8s_ease-in-out_infinite]"
            />
          </>
        )}
        <div
          className={
            node.state === "completed"
              ? "grid h-full w-full place-items-center rounded-full bg-olive text-surface-dark-foreground"
              : node.state === "current"
                ? "relative grid h-full w-full place-items-center rounded-full bg-gold text-foreground font-display text-lg font-semibold shadow-[0_10px_30px_-10px_oklch(0.75_0.11_82/0.55)] ring-2 ring-background"
                : "grid h-full w-full place-items-center rounded-full bg-card text-locked-foreground ring-1 ring-border"
          }
        >
          {node.state === "completed" && <Check className="h-4 w-4" strokeWidth={2.5} />}
          {node.state === "current" && <span>{node.lesson.index}</span>}
          {node.state === "locked" && <Lock className="h-3.5 w-3.5" strokeWidth={1.75} />}
        </div>
      </div>

      {/* Side content */}
      {isCurrent ? (
        <div className="absolute left-1/2 top-full mt-4 w-[19rem] max-w-[86vw] -translate-x-1/2">
          <CurrentLessonCard lesson={node.lesson} />
        </div>
      ) : (
        <div
          className="absolute top-1/2 -translate-y-1/2"
          style={
            stackOnLeft
              ? { right: `calc(100% + 14px)` }
              : { left: `calc(100% + 14px)` }
          }
        >
          <div
            className={
              stackOnLeft ? "min-w-[9rem] text-right" : "min-w-[9rem] text-left"
            }
          >
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-olive-soft">
              Clase {node.lesson.index}
            </p>
            <p
              className={
                "mt-1 text-[13px] leading-tight " +
                (node.state === "completed"
                  ? "text-foreground/85"
                  : "text-foreground/50")
              }
            >
              {node.lesson.title}
            </p>
            {node.state === "locked" && node.lesson.preview && (
              <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground/70">
                <span className="text-olive-soft/80">Aprenderás · </span>
                <span className="normal-case tracking-normal text-foreground/55">
                  {node.lesson.preview}
                </span>
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
});

export const JourneyNodeItem = memo(JourneyNodeItemImpl);