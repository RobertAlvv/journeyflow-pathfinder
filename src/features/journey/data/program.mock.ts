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
        },
        {
          id: "s1-c4",
          index: 4,
          title: "Giros y Vacilón",
          state: "locked",
        },
        {
          id: "s1-c5",
          index: 5,
          title: "Rueda de Casino Básica",
          state: "locked",
        },
        {
          id: "s1-c6",
          index: 6,
          title: "Combinación Final",
          state: "locked",
        },
      ],
    },
    {
      id: "radacina",
      name: "Rădăcină (Raíz)",
      weeksLabel: "Semanas 17 - 28",
      lessons: [
        { id: "s2-c1", index: 7, title: "Son Cubano Tradicional", state: "locked" },
        { id: "s2-c2", index: 8, title: "Contratiempo y Musicalidad", state: "locked" },
        { id: "s2-c3", index: 9, title: "Dile Que No — Variaciones", state: "locked" },
        { id: "s2-c4", index: 10, title: "Guapea con Estilo", state: "locked" },
        { id: "s2-c5", index: 11, title: "Enchufla Doble", state: "locked" },
      ],
    },
    {
      id: "floare",
      name: "Floare (Flor)",
      weeksLabel: "Semanas 29 - 40",
      lessons: [
        { id: "s3-c1", index: 12, title: "Sombrero y Setenta", state: "locked" },
        { id: "s3-c2", index: 13, title: "Cadena y Exhibela", state: "locked" },
        { id: "s3-c3", index: 14, title: "Coreografía Grupal", state: "locked" },
        { id: "s3-c4", index: 15, title: "Muestra Final", state: "locked" },
      ],
    },
  ],
};