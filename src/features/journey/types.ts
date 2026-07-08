export type LessonState = "completed" | "current" | "locked";

/**
 * Contextual variants for the active-session card. Only one applies at a time.
 * Each variant adds at most 1 new element to the card (chip OR banner OR sello).
 */
export type LessonCardVariant =
  | "confirm"          // default — falta > 60 min
  | "starting_soon"    // < 60 min para empezar
  | "payment_due"      // cuota vencida o próxima
  | "unlocked"         // clase recién habilitada
  | "new_video"        // recurso nuevo en clase vista
  | "exam"             // la próxima sesión es evaluación
  | "stage_completed"; // se terminó la etapa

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
  /** Contextual state variant for the current-session card. */
  variant?: LessonCardVariant;
  /** Human label used by starting_soon (e.g. "42 min"). */
  startsInLabel?: string;
  /** Human label used by payment_due (e.g. "Cuota vence en 2 días"). */
  paymentLabel?: string;
  /** Human label used by new_video (e.g. "1 recurso nuevo"). */
  newVideoLabel?: string;
  /** Kind of session — used by exam variant. */
  kind?: "class" | "exam";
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