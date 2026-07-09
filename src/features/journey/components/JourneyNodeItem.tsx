import { forwardRef, memo } from "react";
import { Check, Lock } from "lucide-react";
import type { JourneyNode } from "../types";
import { CurrentLessonCard } from "./CurrentLessonCard";
import { useConfetti } from "../lib/useConfetti";

type Props = {
  node: JourneyNode;
  x: number; // px, node center
  y: number; // px, node center
  onCompletedTap?: (nodeId: string) => void;
};

const NODE_SIZE = 44;
const CURRENT_SIZE = 56;

const JourneyNodeItemImpl = forwardRef<HTMLDivElement, Props>(function JourneyNodeItem(
  { node, x, y, onCompletedTap },
  ref,
) {
  const size = node.state === "current" ? CURRENT_SIZE : NODE_SIZE;
  const stackOnLeft = node.lane === "right"; // labels go to the opposite side
  const isCurrent = node.state === "current";
  // Demo hook: the most-recently-completed node gets a one-off celebration.
  // For a static mock we mark the last completed node as "just completed".
  const justCompleted =
    node.state === "completed" && node.lesson.id.endsWith("-c2");
  const confetti = useConfetti(7, node.journeyIndex + 1);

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
          <span
            aria-hidden
            className="pointer-events-none absolute -inset-1.5 rounded-full ring-1 ring-gold-soft/60"
          />
        )}
        {justCompleted && (
          <>
            <span
              aria-hidden
              className="ceres-halo pointer-events-none absolute inset-0 rounded-full"
              style={{ background: "oklch(0.75 0.11 82 / 0.45)" }}
            />
            {confetti.map((p) => (
              <span
                key={p.id}
                aria-hidden
                className="ceres-confetti pointer-events-none absolute left-1/2 top-1/2 block rounded-[1px]"
                style={{
                  width: p.size,
                  height: p.size + 1,
                  background: p.color,
                  ["--tx" as string]: `${p.tx * 0.5}px`,
                  ["--ty" as string]: `${p.ty * 0.5}px`,
                  ["--tr" as string]: `${p.tr}deg`,
                  ["--dur" as string]: `${p.dur}ms`,
                  animationDelay: `${p.delay}ms`,
                }}
              />
            ))}
          </>
        )}
        {node.state === "completed" ? (
          <button
            type="button"
            onClick={() => onCompletedTap?.(node.id)}
            aria-label={`Ver detalle de la clase ${node.lesson.index}`}
            className="grid h-full w-full place-items-center rounded-full bg-olive text-surface-dark-foreground ring-1 ring-border/50 transition-transform active:scale-[0.95]"
          >
            <Check
              className={justCompleted ? "ceres-stamp h-4 w-4" : "h-4 w-4"}
              strokeWidth={2.5}
            />
          </button>
        ) : node.state === "current" ? (
          <div className="relative grid h-full w-full place-items-center rounded-full bg-gold-soft text-foreground/85 font-display text-lg font-semibold ring-1 ring-border/50">
            <span>{node.lesson.index}</span>
          </div>
        ) : (
          <div className="grid h-full w-full place-items-center rounded-full bg-card text-locked-foreground ring-1 ring-border/60">
            <Lock className="h-3.5 w-3.5" strokeWidth={1.75} />
          </div>
        )}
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