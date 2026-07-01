import { memo, useMemo } from "react";
import type { Lane } from "../types";

type Props = {
  lanes: Lane[];
  width: number;
  spacing: number;
  topOffset: number;
};

const LANE_X: Record<Lane, number> = { left: 0.22, center: 0.5, right: 0.78 };

function JourneyPathImpl({ lanes, width, spacing, topOffset }: Props) {
  const height = topOffset * 2 + spacing * Math.max(lanes.length - 1, 0);

  const d = useMemo(() => {
    if (lanes.length === 0) return "";
    const points = lanes.map((lane, i) => ({
      x: LANE_X[lane] * width,
      y: topOffset + i * spacing,
    }));
    let path = `M ${points[0]!.x} ${points[0]!.y}`;
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1]!;
      const curr = points[i]!;
      const midY = (prev.y + curr.y) / 2;
      path += ` C ${prev.x} ${midY}, ${curr.x} ${midY}, ${curr.x} ${curr.y}`;
    }
    return path;
  }, [lanes, width, spacing, topOffset]);

  return (
    <svg
      className="pointer-events-none absolute inset-x-0 top-0"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
    >
      <defs>
        <filter id="road-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      {/* Soft cushion */}
      <path
        d={d}
        fill="none"
        stroke="var(--path)"
        strokeWidth={44}
        strokeLinecap="round"
        opacity={0.5}
        filter="url(#road-shadow)"
      />
      {/* Road body */}
      <path
        d={d}
        fill="none"
        stroke="var(--path)"
        strokeWidth={30}
        strokeLinecap="round"
      />
      {/* Center dashed line */}
      <path
        d={d}
        fill="none"
        stroke="var(--path-dash)"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeDasharray="2 8"
        opacity={0.8}
      />
    </svg>
  );
}

export const JourneyPath = memo(JourneyPathImpl);