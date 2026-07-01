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
      nodes.push({
        id: lesson.id,
        journeyIndex,
        stageId: stage.id,
        stageName: stage.name,
        lesson,
        lane: LANE_PATTERN[journeyIndex % LANE_PATTERN.length]!,
        state: lesson.state,
      });
      journeyIndex += 1;
    }
  }
  return nodes;
}