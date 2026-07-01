import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  const stageByNode = useMemo(
    () => new Map(nodes.map((n) => [n.id, n.stageId] as const)),
    [nodes],
  );
  const visible = useRef(new Map<string, number>());
  const observerRef = useRef<IntersectionObserver | null>(null);
  const elements = useRef(new Set<HTMLElement>());

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const nodeId = (entry.target as HTMLElement).dataset.nodeId;
          if (!nodeId) continue;
          if (entry.isIntersecting) {
            visible.current.set(nodeId, entry.intersectionRatio);
          } else {
            visible.current.delete(nodeId);
          }
        }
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
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );
    observerRef.current = observer;
    // Observe anything already registered before this effect ran.
    for (const el of elements.current) observer.observe(el);
    return () => {
      observer.disconnect();
      observerRef.current = null;
      visible.current.clear();
    };
  }, [stageByNode]);

  const register = useCallback((_nodeId: string, el: HTMLElement | null) => {
    if (el) {
      elements.current.add(el);
      observerRef.current?.observe(el);
    }
    // Detached DOM nodes are auto-unobserved; no bookkeeping needed for removal.
  }, []);

  return { activeStageId, register };
}