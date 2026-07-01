import { memo } from "react";
import { ChevronRight, Clock, MapPin, User } from "lucide-react";
import type { Lesson } from "../types";

function CurrentLessonCardImpl({ lesson }: { lesson: Lesson }) {
  return (
    <div className="w-full max-w-[15rem] rounded-2xl border border-border/70 bg-card p-4 shadow-[var(--shadow-lifted)]">
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ember">
        Clase {lesson.index}
      </p>
      <h3 className="mt-1 font-display text-xl italic leading-tight text-foreground">
        {lesson.title}
      </h3>

      <ul className="mt-3 space-y-1.5 text-[13px] text-foreground/85">
        {lesson.schedule && (
          <li className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-muted-foreground" />
            <span>{lesson.schedule}</span>
          </li>
        )}
        {lesson.teacher && (
          <li className="flex items-center gap-2">
            <User className="h-3.5 w-3.5 text-muted-foreground" />
            <span>{lesson.teacher}</span>
          </li>
        )}
        {lesson.location && (
          <li className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
            <span>{lesson.location}</span>
          </li>
        )}
      </ul>

      {lesson.objective && (
        <div className="mt-3 border-t border-border/60 pt-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ember">
            Objetivo actual
          </p>
          <p className="mt-1 text-[13px] leading-snug text-foreground/90">
            {lesson.objective}
          </p>
        </div>
      )}

      {lesson.attendance && (
        <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-3">
          <span className="text-[12px] text-muted-foreground">Asistencia</span>
          <span className="rounded-full bg-gold-soft/60 px-2.5 py-0.5 text-[11px] font-medium text-foreground">
            {lesson.attendance === "pending"
              ? "Pendiente"
              : lesson.attendance === "confirmed"
                ? "Confirmada"
                : "Faltó"}
          </span>
        </div>
      )}

      <button
        type="button"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-soft)] transition-transform active:scale-[0.98]"
      >
        Ver clase
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}

export const CurrentLessonCard = memo(CurrentLessonCardImpl);