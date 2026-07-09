// Mock data covering every state the new components need to preview.
// No API calls — everything is driven by props.

export type ResourceKind = "video" | "audio" | "pdf";

export type ClassResource = {
  id: string;
  kind: ResourceKind;
  title: string;
  duration: string; // human label, e.g. "8 min"
  src?: string; // optional media url for the fullscreen player
};

export type CompletedClassDetail = {
  id: string;
  index: number;
  stageLabel: string; // "Etapa 1"
  dateLabel: string; // "Sáb, 15 mar 2026"
  title: string;
  attendance: "asistida" | "falto" | "justificada";
  resources: ClassResource[];
  teacherName: string;
  teacherNotes: string | null;
};

export const completedDetails: Record<string, CompletedClassDetail> = {
  "s1-c1": {
    id: "s1-c1",
    index: 1,
    stageLabel: "Etapa 1",
    dateLabel: "Sáb, 22 feb 2026",
    title: "Fundamentos de la Salsa Cubana",
    attendance: "asistida",
    resources: [
      { id: "r1", kind: "video", title: "Repaso del paso básico", duration: "6 min" },
      { id: "r2", kind: "audio", title: "Escucha la clave 2-3", duration: "3 min" },
      { id: "r3", kind: "pdf", title: "Guía de postura", duration: "2 páginas" },
    ],
    teacherName: "Diego Montes",
    teacherNotes:
      "Tu peso corporal ya empieza a asentarse en el tiempo fuerte. Sigue trabajando la relajación de los hombros — cuando el torso se libera, el paso encuentra su propia música.",
  },
  "s1-c2": {
    id: "s1-c2",
    index: 2,
    stageLabel: "Etapa 1",
    dateLabel: "Sáb, 01 mar 2026",
    title: "Paso Básico y Peso Corporal",
    attendance: "justificada",
    resources: [],
    teacherName: "Diego Montes",
    teacherNotes: null,
  },
};

export type PaymentStatus =
  | { status: "current" }
  | { status: "upcoming"; daysUntilDue: number }
  | { status: "overdue" };

export const paymentStates: Record<string, PaymentStatus> = {
  current: { status: "current" },
  upcoming_far: { status: "upcoming", daysUntilDue: 6 },
  upcoming_soon: { status: "upcoming", daysUntilDue: 1 },
  overdue: { status: "overdue" },
};

export type StreakState = {
  streakDays: number;
  nextClassIn: number; // hours until next class
  confirmed: boolean;
  broken: boolean;
};

export const streakStates: Record<string, StreakState> = {
  hidden: { streakDays: 0, nextClassIn: 48, confirmed: true, broken: false },
  growing: { streakDays: 2, nextClassIn: 48, confirmed: true, broken: false },
  building: { streakDays: 5, nextClassIn: 48, confirmed: true, broken: false },
  strong: { streakDays: 9, nextClassIn: 48, confirmed: true, broken: false },
  exceptional: { streakDays: 21, nextClassIn: 48, confirmed: true, broken: false },
  at_risk: { streakDays: 6, nextClassIn: 18, confirmed: false, broken: false },
  broken: { streakDays: 0, nextClassIn: 48, confirmed: true, broken: true },
};