import type { JourneyNode, Lane, Program } from "../types";

// Serpentine pattern — the road weaves without repeating a straight column.
const LANE_PATTERN: readonly Lane[] = [
  "center",
  "left",
  "right",
  "left",
  "center",
  "right",
];

export function buildJourneyNodes(program: Program): JourneyNode[] {
  const nodes: JourneyNode[] = [];
  let journeyIndex = 0;
  for (const stage of program.stages) {
    for (const lesson of stage.lessons) {
      // Current lesson always occupies the center lane so the expanded card
      // sits over the path without colliding with adjacent node labels.
      const lane: JourneyNode["lane"] =
        lesson.state === "current"
          ? "center"
          : LANE_PATTERN[journeyIndex % LANE_PATTERN.length]!;
      nodes.push({
        id: lesson.id,
        journeyIndex,
        stageId: stage.id,
        stageName: stage.name,
        lesson,
        lane,
        state: lesson.state,
      });
      journeyIndex += 1;
    }
  }
  return nodes;
}