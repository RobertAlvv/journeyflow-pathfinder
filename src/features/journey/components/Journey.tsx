import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { JourneyNode, Lane } from "../types";
import { JourneyPath } from "./JourneyPath";
import { JourneyNodeItem } from "./JourneyNodeItem";

const LANE_X: Record<Lane, number> = { left: 0.22, center: 0.5, right: 0.78 };
const SPACING = 180;
const CURRENT_EXTRA = 120; // extra room around the expanded current card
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
  const positions = useMemo(() => {
    let y = TOP_OFFSET;
    const out: { x: number; y: number }[] = [];
    for (let i = 0; i < nodes.length; i++) {
      const prev = nodes[i - 1];
      const curr = nodes[i]!;
      if (i > 0) {
        const bump =
          prev?.state === "current" || curr.state === "current"
            ? CURRENT_EXTRA
            : 0;
        y += SPACING + bump;
      }
      out.push({ x: LANE_X[curr.lane] * width, y });
    }
    return out;
  }, [nodes, width]);

  const totalHeight =
    (positions[positions.length - 1]?.y ?? TOP_OFFSET) + TOP_OFFSET;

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