export type LessonState = "completed" | "current" | "locked";

export type Lesson = {
  id: string;
  index: number; // "Clase N" within the whole program (1-based)
  title: string;
  state: LessonState;
  schedule?: string;
  teacher?: string;
  location?: string;
  objective?: string;
  attendance?: "pending" | "confirmed" | "missed";
  /** Short teaser shown on locked nodes to spark curiosity. */
  preview?: string;
  /** Title of the lesson unlocked after this one — used on the current card. */
  unlocks?: string;
  /** Count of downloadable resources (videos/audios/reads) for this lesson. */
  resourcesCount?: number;
};

export type Stage = {
  id: string;
  name: string;        // e.g. "Sămânță (Semilla)"
  romanized?: string;
  weeksLabel: string;  // e.g. "Semanas 5 - 16"
  lessons: Lesson[];
};

export type Program = {
  id: string;
  brand: string;
  stages: Stage[];
};

export type Lane = "left" | "center" | "right";

export type JourneyNode = {
  id: string;
  journeyIndex: number;
  stageId: string;
  stageName: string;
  lesson: Lesson;
  lane: Lane;
  state: LessonState;
};