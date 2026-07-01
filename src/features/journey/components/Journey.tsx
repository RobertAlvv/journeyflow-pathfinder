import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { JourneyNode, Lane } from "../types";
import { JourneyPath } from "./JourneyPath";
import { JourneyNodeItem } from "./JourneyNodeItem";

const LANE_X: Record<Lane, number> = { left: 0.22, center: 0.5, right: 0.78 };
const SPACING = 180;
const TOP_OFFSET = 90;

type Props = {
  nodes: JourneyNode[];
  registerNode: (nodeId: string, el: HTMLElement | null) => void;
};

export function Journey({ nodes, registerNode }: Props) {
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

  const lanes = useMemo(() => nodes.map((n) => n.lane), [nodes]);
  const positions = useMemo(
    () =>
      nodes.map((n) => ({
        x: LANE_X[n.lane] * width,
        y: TOP_OFFSET + n.journeyIndex * SPACING,
      })),
    [nodes, width],
  );

  const totalHeight = TOP_OFFSET * 2 + Math.max(nodes.length - 1, 0) * SPACING;

  const setRef = useCallback(
    (nodeId: string) => (el: HTMLDivElement | null) => registerNode(nodeId, el),
    [registerNode],
  );

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full"
      style={{ height: totalHeight }}
    >
      {width > 0 && (
        <>
          <JourneyPath
            lanes={lanes}
            width={width}
            spacing={SPACING}
            topOffset={TOP_OFFSET}
          />
          {nodes.map((node, i) => (
            <JourneyNodeItem
              key={node.id}
              ref={setRef(node.id)}
              node={node}
              x={positions[i]!.x}
              y={positions[i]!.y}
            />
          ))}
        </>
      )}
    </div>
  );
}