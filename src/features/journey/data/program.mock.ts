import type { Program } from "../types";

export const program: Program = {
  id: "ceres-salsa-cubana",
  brand: "CERES",
  stages: [
    {
      id: "samanta",
      name: "Sămânță (Semilla)",
      weeksLabel: "Semanas 5 - 16",
      lessons: [
        {
          id: "s1-c1",
          index: 1,
          title: "Fundamentos de la Salsa Cubana",
          state: "completed",
        },
        {
          id: "s1-c2",
          index: 2,
          title: "Paso Básico y Peso Corporal",
          state: "completed",
        },
        {
          id: "s1-c3",
          index: 3,
          title: "Timba — Salsa Cubana",
          state: "current",
          schedule: "Hoy · Sáb, 18:00",
          teacher: "Diego Montes",
          location: "Salón Caribe",
          objective: "Reconocer la clave cubana",
          attendance: "pending",
          unlocks: "Rueda de Casino Básica",
          resourcesCount: 2,
          // Cambia `variant` para previsualizar cada estado contextual:
          // "confirm" | "starting_soon" | "payment_due" | "unlocked"
          //  | "new_video" | "exam" | "stage_completed"
          variant: "starting_soon",
          startsInLabel: "Comienza en 42 min",
          paymentLabel: "Cuota vence en 2 días",
          newVideoLabel: "1 recurso nuevo",
          kind: "class",
        },
        {
          id: "s1-c4",
          index: 4,
          title: "Giros y Vacilón",
          state: "locked",
          preview: "Cambio de pareja",
        },
        {
          id: "s1-c5",
          index: 5,
          title: "Rueda de Casino Básica",
          state: "locked",
          preview: "Rueda en grupo",
        },
        {
          id: "s1-c6",
          index: 6,
          title: "Combinación Final",
          state: "locked",
          preview: "Cerrar la etapa Semilla",
        },
      ],
    },
    {
      id: "radacina",
      name: "Rădăcină (Raíz)",
      weeksLabel: "Semanas 17 - 28",
      lessons: [
        { id: "s2-c1", index: 7, title: "Son Cubano Tradicional", state: "locked", preview: "Raíces del son" },
        { id: "s2-c2", index: 8, title: "Contratiempo y Musicalidad", state: "locked", preview: "Musicalidad" },
        { id: "s2-c3", index: 9, title: "Dile Que No — Variaciones", state: "locked", preview: "Nuevas variantes" },
        { id: "s2-c4", index: 10, title: "Guapea con Estilo", state: "locked", preview: "Estilo personal" },
        { id: "s2-c5", index: 11, title: "Enchufla Doble", state: "locked", preview: "Doble enchufla" },
      ],
    },
    {
      id: "floare",
      name: "Floare (Flor)",
      weeksLabel: "Semanas 29 - 40",
      lessons: [
        { id: "s3-c1", index: 12, title: "Sombrero y Setenta", state: "locked", preview: "Figuras clásicas" },
        { id: "s3-c2", index: 13, title: "Cadena y Exhibela", state: "locked", preview: "Encadenar figuras" },
        { id: "s3-c3", index: 14, title: "Coreografía Grupal", state: "locked", preview: "Bailar en grupo" },
        { id: "s3-c4", index: 15, title: "Muestra Final", state: "locked", preview: "Muestra en escena" },
      ],
    },
  ],
};