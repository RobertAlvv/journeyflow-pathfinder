import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { JourneyNode, Lane, Program } from "../types";
import { JourneyPath } from "./JourneyPath";
import { JourneyNodeItem } from "./JourneyNodeItem";
import { StageMilestoneCard } from "./StageMilestoneCard";

const LANE_X: Record<Lane, number> = { left: 0.22, center: 0.5, right: 0.78 };
const SPACING = 130;
const CURRENT_EXTRA_AFTER = 560; // room for the dark expanded card (with unlock strip + secondary row)
const CURRENT_EXTRA_BEFORE = 40; // breathing room above
const MILESTONE_EXTRA = 340; // room for the StageMilestoneCard
const TOP_OFFSET = 70;

type Props = {
  nodes: JourneyNode[];
  registerNode: (nodeId: string, el: HTMLElement | null) => void;
  program: Program;
  onCompletedTap?: (nodeId: string) => void;
};

export function Journey({ nodes, registerNode, program, onCompletedTap }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) setWidth(entry.contentRect.width);
    });
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  // Which stages are fully completed → trigger a milestone card AFTER their last node.
  const milestoneAfterStageId = useMemo(() => {
    const completedStages = new Set<string>();
    for (const stage of program.stages) {
      if (
        stage.lessons.length > 0 &&
        stage.lessons.every((l) => l.state === "completed")
      ) {
        completedStages.add(stage.id);
      }
    }
    return completedStages;
  }, [program.stages]);

  const positions = useMemo(() => {
    let y = TOP_OFFSET;
    const out: { x: number; y: number; milestoneAfter: boolean }[] = [];
    for (let i = 0; i < nodes.length; i++) {
      const prev = nodes[i - 1];
      const curr = nodes[i]!;
      const stageChanged = prev && prev.stageId !== curr.stageId;
      const insertMilestone = !!(prev && stageChanged && milestoneAfterStageId.has(prev.stageId));
      if (i > 0) {
        const bump =
          prev?.state === "current"
            ? CURRENT_EXTRA_AFTER
            : curr.state === "current"
              ? CURRENT_EXTRA_BEFORE
              : 0;
        y += SPACING + bump + (insertMilestone ? MILESTONE_EXTRA : 0);
      }
      out.push({ x: LANE_X[curr.lane] * width, y, milestoneAfter: false });
      if (prev && insertMilestone) {
        // mark the previous position as having a milestone that renders between prev and curr
        out[i - 1]!.milestoneAfter = true;
      }
    }
    return out;
  }, [nodes, width, milestoneAfterStageId]);

  const totalHeight =
    (positions[positions.length - 1]?.y ?? TOP_OFFSET) + TOP_OFFSET;

  const setRef = useCallback(
    (nodeId: string) => (el: HTMLDivElement | null) => registerNode(nodeId, el),
    [registerNode],
  );

  // Build milestone descriptors positioned between the two nodes
  const milestones = useMemo(() => {
    const items: {
      key: string;
      y: number;
      stageName: string;
      nextStageName?: string;
      lessonsCount: number;
      weeksLabel: string;
    }[] = [];
    for (let i = 0; i < nodes.length; i++) {
      if (!positions[i]?.milestoneAfter) continue;
      const prevNode = nodes[i]!;
      const nextNode = nodes[i + 1];
      const prevStage = program.stages.find((s) => s.id === prevNode.stageId);
      const nextStage = nextNode
        ? program.stages.find((s) => s.id === nextNode.stageId)
        : undefined;
      if (!prevStage) continue;
      const midY = (positions[i]!.y + (positions[i + 1]?.y ?? positions[i]!.y)) / 2;
      items.push({
        key: `milestone-${prevStage.id}`,
        y: midY,
        stageName: prevStage.name,
        nextStageName: nextStage?.name,
        lessonsCount: prevStage.lessons.length,
        weeksLabel: prevStage.weeksLabel,
      });
    }
    return items;
  }, [nodes, positions, program.stages]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full"
      style={{ height: totalHeight }}
    >
      {width > 0 && (
        <>
          <JourneyPath
            points={positions.map((p) => ({ x: p.x, y: p.y }))}
            width={width}
            height={totalHeight}
          />
          {nodes.map((node, i) => (
            <JourneyNodeItem
              key={node.id}
              ref={setRef(node.id)}
              node={node}
              x={positions[i]!.x}
              y={positions[i]!.y}
              onCompletedTap={onCompletedTap}
            />
          ))}
          {milestones.map((m) => (
            <div
              key={m.key}
              className="absolute left-1/2 w-[19rem] max-w-[86vw] -translate-x-1/2"
              style={{ top: m.y, transform: "translate(-50%, -50%)" }}
            >
              <StageMilestoneCard
                stageName={m.stageName}
                nextStageName={m.nextStageName}
                lessonsCount={m.lessonsCount}
                weeksLabel={m.weeksLabel}
              />
            </div>
          ))}
        </>
      )}
    </div>
  );
}