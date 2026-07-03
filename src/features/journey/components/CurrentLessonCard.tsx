import { memo } from "react";
import { ArrowRight, Clock, MapPin, Sparkles, User } from "lucide-react";
import type { Lesson } from "../types";

function CurrentLessonCardImpl({ lesson }: { lesson: Lesson }) {
  const attendanceLabel =
    lesson.attendance === "pending"
      ? "Pendiente"
      : lesson.attendance === "confirmed"
        ? "Confirmada"
        : lesson.attendance === "missed"
          ? "Faltó"
          : null;

  return (
    <article className="relative w-full overflow-hidden rounded-[28px] bg-surface-dark p-6 text-surface-dark-foreground">
      {/* Decorative arcs — same feel as "Salsa Cubana" card */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full border border-surface-dark-foreground/10"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full border border-surface-dark-foreground/[0.06]"
      />

      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center rounded-full bg-surface-dark-foreground/[0.08] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-surface-dark-muted">
          Clase {lesson.index}
        </span>
      </div>

      <h3 className="relative mt-4 font-display text-[28px] leading-[1.05] text-surface-dark-foreground">
        {lesson.title}
      </h3>

      <ul className="relative mt-4 space-y-2 text-[13px] text-surface-dark-foreground/85">
        {lesson.schedule && (
          <li className="flex items-center gap-2.5">
            <Clock className="h-3.5 w-3.5 text-surface-dark-muted" />
            <span>{lesson.schedule}</span>
          </li>
        )}
        {lesson.teacher && (
          <li className="flex items-center gap-2.5">
            <User className="h-3.5 w-3.5 text-surface-dark-muted" />
            <span>{lesson.teacher}</span>
          </li>
        )}
        {lesson.location && (
          <li className="flex items-center gap-2.5">
            <MapPin className="h-3.5 w-3.5 text-surface-dark-muted" />
            <span>{lesson.location}</span>
          </li>
        )}
      </ul>

      {lesson.objective && (
        <div className="relative mt-5 border-t border-surface-dark-foreground/10 pt-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-surface-dark-muted">
            Objetivo
          </p>
          <p className="mt-1.5 text-[13px] leading-snug text-surface-dark-foreground/90">
            {lesson.objective}
          </p>
        </div>
      )}

      {lesson.unlocks && (
        <div className="relative mt-4 flex items-start gap-2.5 rounded-2xl bg-surface-dark-foreground/[0.06] px-3.5 py-3">
          <Sparkles className="mt-[2px] h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={1.75} />
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-surface-dark-muted">
              Al completar desbloquearás
            </p>
            <p className="mt-0.5 truncate text-[13px] text-surface-dark-foreground/95">
              {lesson.unlocks}
            </p>
          </div>
        </div>
      )}

      {attendanceLabel && (
        <div className="relative mt-4 inline-flex items-center gap-2 rounded-full bg-surface-dark-foreground/[0.08] px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-surface-dark-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          Asistencia · {attendanceLabel}
        </div>
      )}

      <button
        type="button"
        className="relative mt-6 w-full rounded-full bg-gold px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-foreground transition-transform active:scale-[0.99]"
      >
        Confirmar asistencia
      </button>

      <div className="relative mt-3 flex items-center justify-between text-[12px]">
        {lesson.resourcesCount ? (
          <button
            type="button"
            className="inline-flex items-center gap-1 text-surface-dark-foreground/80 transition-opacity hover:opacity-100 opacity-90"
          >
            <span>Explorar {lesson.resourcesCount} recursos</span>
            <ArrowRight className="h-3 w-3" strokeWidth={1.75} />
          </button>
        ) : (
          <span />
        )}
        <button
          type="button"
          className="inline-flex items-center gap-1 text-surface-dark-muted transition-colors hover:text-surface-dark-foreground"
        >
          <span>Ver detalle</span>
          <ArrowRight className="h-3 w-3" strokeWidth={1.75} />
        </button>
      </div>
    </article>
  );
}

export const CurrentLessonCard = memo(CurrentLessonCardImpl);