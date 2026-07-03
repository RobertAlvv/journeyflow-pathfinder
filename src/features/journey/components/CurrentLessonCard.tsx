import { memo } from "react";
import { ArrowRight, Clock, MapPin, User } from "lucide-react";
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
    <article className="relative w-full overflow-hidden rounded-[28px] bg-surface-dark px-7 py-8 text-surface-dark-foreground">
      {/* Decorative arcs — same feel as "Salsa Cubana" card */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full border border-surface-dark-foreground/[0.09]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border border-surface-dark-foreground/[0.05]"
      />

      {/* Eyebrow */}
      <p className="relative text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
        Tu próxima sesión · Clase {lesson.index}
      </p>

      {/* Title */}
      <h3 className="relative mt-3 font-display text-[30px] leading-[1.02] text-surface-dark-foreground">
        {lesson.title}
      </h3>

      {/* Description — objective integrated as editorial body */}
      {lesson.objective && (
        <p className="relative mt-3 text-[14px] leading-relaxed text-surface-dark-foreground/80">
          {lesson.objective}
        </p>
      )}

      {/* Logistics — inline, no container */}
      {(lesson.schedule || lesson.teacher || lesson.location) && (
        <ul className="relative mt-6 space-y-2.5 text-[13px] text-surface-dark-foreground/75">
          {lesson.schedule && (
            <li className="flex items-center gap-3">
              <Clock className="h-3.5 w-3.5 text-surface-dark-muted" strokeWidth={1.75} />
              <span>{lesson.schedule}</span>
            </li>
          )}
          {lesson.teacher && (
            <li className="flex items-center gap-3">
              <User className="h-3.5 w-3.5 text-surface-dark-muted" strokeWidth={1.75} />
              <span>{lesson.teacher}</span>
            </li>
          )}
          {lesson.location && (
            <li className="flex items-center gap-3">
              <MapPin className="h-3.5 w-3.5 text-surface-dark-muted" strokeWidth={1.75} />
              <span>{lesson.location}</span>
            </li>
          )}
        </ul>
      )}

      {/* Unlock hint — divider + typography only */}
      {lesson.unlocks && (
        <div className="relative mt-7 border-t border-surface-dark-foreground/10 pt-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-surface-dark-muted">
            Al completar desbloquearás
          </p>
          <p className="mt-1.5 text-[15px] italic font-display text-surface-dark-foreground/95">
            {lesson.unlocks}
          </p>
        </div>
      )}

      {/* Primary action — dominates */}
      <button
        type="button"
        className="relative mt-8 w-full rounded-full bg-gold px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-foreground transition-transform active:scale-[0.99]"
      >
        Confirmar asistencia
      </button>

      {attendanceLabel && (
        <p className="relative mt-3 text-center text-[11px] uppercase tracking-[0.18em] text-surface-dark-muted">
          Asistencia · {attendanceLabel}
        </p>
      )}

      {/* Secondary actions — auxiliary links, generous breathing room */}
      <div className="relative mt-8 flex items-center justify-between gap-4 text-[12px]">
        <button
          type="button"
          className="inline-flex items-center gap-1.5 text-surface-dark-muted transition-colors hover:text-surface-dark-foreground"
        >
          <span>Ver detalle</span>
          <ArrowRight className="h-3 w-3" strokeWidth={1.75} />
        </button>
        {lesson.resourcesCount ? (
          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-surface-dark-muted transition-colors hover:text-surface-dark-foreground"
          >
            <span>{lesson.resourcesCount} recursos</span>
            <ArrowRight className="h-3 w-3" strokeWidth={1.75} />
          </button>
        ) : null}
      </div>
    </article>
  );
}

export const CurrentLessonCard = memo(CurrentLessonCardImpl);