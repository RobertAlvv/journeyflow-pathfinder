import { useEffect, useRef, useState } from "react";
import type { JourneyNode } from "../types";

/**
 * Observes which JourneyNode is closest to the viewport center and returns its
 * stageId. The Journey renderer registers refs; the sticky header reads state.
 * No imperative sync from the renderer — one-way flow.
 */
export function useActiveStage(nodes: JourneyNode[]) {
  const [activeStageId, setActiveStageId] = useState<string>(
    nodes[0]?.stageId ?? "",
  );
  const refs = useRef(new Map<string, HTMLElement>());
  const visible = useRef(new Map<string, number>()); // nodeId -> intersectionRatio

  const register = (nodeId: string, el: HTMLElement | null) => {
    if (el) refs.current.set(nodeId, el);
    else refs.current.delete(nodeId);
  };

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const stageByNode = new Map(nodes.map((n) => [n.id, n.stageId] as const));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const nodeId = (entry.target as HTMLElement).dataset.nodeId!;
          if (entry.isIntersecting) {
            visible.current.set(nodeId, entry.intersectionRatio);
          } else {
            visible.current.delete(nodeId);
          }
        }
        // Winner: the visible node with highest ratio; tie → smallest journeyIndex.
        let bestId: string | null = null;
        let bestRatio = -1;
        for (const [id, ratio] of visible.current) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) {
          const stageId = stageByNode.get(bestId);
          if (stageId) setActiveStageId(stageId);
        }
      },
      {
        // Centered band — feels like "what the user is looking at".
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    for (const el of refs.current.values()) observer.observe(el);
    return () => observer.disconnect();
  }, [nodes]);

  return { activeStageId, register };
}