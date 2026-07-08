import { memo } from "react";
import {
  AlertCircle,
  ArrowRight,
  Award,
  Clock,
  FileText,
  MapPin,
  Play,
  Unlock,
  User,
} from "lucide-react";
import type { Lesson, LessonCardVariant } from "../types";
import { useConfetti } from "../lib/useConfetti";

type VariantSpec = {
  eyebrow: (l: Lesson) => string;
  cta: string;
  // container tone: "dark" (default oliva), "parchment", "gold-bright"
  tone: "dark" | "parchment" | "gold-bright";
  // subtle accent border color
  accent?: string;
};

const VARIANTS: Record<LessonCardVariant, VariantSpec> = {
  confirm: {
    eyebrow: (l) => `Tu próxima sesión · Clase ${l.index}`,
    cta: "Confirmar asistencia",
    tone: "dark",
  },
  starting_soon: {
    eyebrow: () => "Tu sesión está por comenzar",
    cta: "Entrar al aula",
    tone: "dark",
    accent: "var(--state-amber)",
  },
  payment_due: {
    eyebrow: (l) => `Tu próxima sesión · Clase ${l.index}`,
    cta: "Regularizar pago",
    tone: "dark",
    accent: "var(--state-clay)",
  },
  unlocked: {
    eyebrow: () => "Nueva clase disponible",
    cta: "Comenzar clase",
    tone: "dark",
    accent: "var(--state-sage)",
  },
  new_video: {
    eyebrow: () => "Contenido nuevo en tu clase",
    cta: "Ver video",
    tone: "dark",
  },
  exam: {
    eyebrow: () => "Prepara tu evaluación",
    cta: "Ver temario",
    tone: "parchment",
  },
  stage_completed: {
    eyebrow: () => "Etapa completada",
    cta: "Comenzar nueva etapa",
    tone: "gold-bright",
  },
};

function CurrentLessonCardImpl({ lesson }: { lesson: Lesson }) {
  const variantKey: LessonCardVariant = lesson.variant ?? "confirm";
  const v = VARIANTS[variantKey];
  const confetti = useConfetti(12, lesson.index || 1);
  const showConfetti = variantKey === "stage_completed";

  const attendanceLabel =
    lesson.attendance === "pending"
      ? "Pendiente"
      : lesson.attendance === "confirmed"
        ? "Confirmada"
        : lesson.attendance === "missed"
          ? "Faltó"
          : null;

  // Container styling per tone
  const toneClass =
    v.tone === "parchment"
      ? "bg-state-parchment text-foreground"
      : v.tone === "gold-bright"
        ? "bg-state-gold-bright text-foreground"
        : "bg-surface-dark text-surface-dark-foreground";

  const isDark = v.tone === "dark";
  const mutedText = isDark ? "text-surface-dark-muted" : "text-foreground/60";
  const bodyText = isDark
    ? "text-surface-dark-foreground/80"
    : "text-foreground/75";
  const dividerBorder = isDark
    ? "border-surface-dark-foreground/10"
    : "border-foreground/10";
  const arcBorder = isDark
    ? "border-surface-dark-foreground/[0.09]"
    : "border-foreground/[0.09]";
  const arcBorderFaint = isDark
    ? "border-surface-dark-foreground/[0.05]"
    : "border-foreground/[0.05]";
  const ctaClass =
    v.tone === "gold-bright"
      ? "bg-surface-dark text-surface-dark-foreground"
      : "bg-gold text-foreground";

  return (
    <article
      className={`relative w-full overflow-hidden rounded-[28px] px-7 py-8 ${toneClass}`}
      style={v.accent ? { boxShadow: `inset 0 0 0 1px ${v.accent}` } : undefined}
    >
      {/* Decorative arcs — same feel as "Salsa Cubana" card */}
      <span
        aria-hidden
        className={`pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full border ${arcBorder}`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border ${arcBorderFaint}`}
      />

      {/* Payment banner — the single new element for payment_due */}
      {variantKey === "payment_due" && lesson.paymentLabel && (
        <div
          className="relative -mx-7 -mt-8 mb-6 flex items-center gap-2 px-7 py-3 text-[11px] font-medium uppercase tracking-[0.18em] animate-fade-in"
          style={{
            background:
              "linear-gradient(90deg, oklch(0.62 0.12 42 / 0.18), oklch(0.62 0.12 42 / 0.06))",
            color: "var(--state-clay)",
          }}
        >
          <AlertCircle className="h-3.5 w-3.5" strokeWidth={2} />
          <span>{lesson.paymentLabel}</span>
        </div>
      )}

      {/* Exam chip — sits above title */}
      {variantKey === "exam" && (
        <span
          className="relative mb-3 inline-flex items-center gap-1.5 rounded-full bg-olive/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-olive"
        >
          <FileText className="h-3 w-3" strokeWidth={2} />
          Evaluación
        </span>
      )}

      {/* Unlocked sello — one-off scale-in */}
      {variantKey === "unlocked" && (
        <span
          aria-hidden
          className="ceres-stamp pointer-events-none absolute right-5 top-5 grid h-14 w-14 place-items-center rounded-full text-[9px] font-semibold uppercase tracking-[0.16em]"
          style={{
            background: "var(--state-sage)",
            color: "var(--olive)",
          }}
        >
          <Unlock className="h-4 w-4" strokeWidth={2} />
        </span>
      )}

      {/* Stage completed — medal */}
      {variantKey === "stage_completed" && (
        <span
          aria-hidden
          className="ceres-stamp pointer-events-none absolute right-5 top-5 grid h-16 w-16 place-items-center rounded-full bg-surface-dark text-gold ring-2 ring-gold"
        >
          <Award className="h-6 w-6" strokeWidth={1.75} />
        </span>
      )}

      {/* Confetti — only for stage_completed, contained inside the card */}
      {showConfetti && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {confetti.map((p) => (
            <span
              key={p.id}
              className="ceres-confetti absolute top-2 block rounded-[1px]"
              style={{
                left: `${p.left}%`,
                width: p.size,
                height: p.size + 2,
                background: p.color,
                ["--tx" as string]: `${p.tx}px`,
                ["--ty" as string]: `${p.ty}px`,
                ["--tr" as string]: `${p.tr}deg`,
                ["--dur" as string]: `${p.dur}ms`,
                animationDelay: `${p.delay}ms`,
              }}
            />
          ))}
        </span>
      )}

      {/* Eyebrow */}
      <p
        className={`relative text-[10px] font-semibold uppercase tracking-[0.22em] ${
          v.tone === "dark" ? "text-gold" : "text-olive"
        }`}
      >
        {v.eyebrow(lesson)}
      </p>

      {/* Title */}
      <h3
        className={`relative mt-3 font-display text-[30px] leading-[1.02] ${
          v.tone === "dark"
            ? "text-surface-dark-foreground"
            : "text-foreground italic"
        }`}
      >
        {lesson.title}
      </h3>

      {/* Starting soon chip — the single new element for starting_soon */}
      {variantKey === "starting_soon" && lesson.startsInLabel && (
        <span
          className="ceres-chip-pulse relative mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em]"
          style={{
            background: "oklch(0.82 0.13 78 / 0.18)",
            color: "var(--state-amber)",
          }}
        >
          <Clock className="h-3.5 w-3.5" strokeWidth={2} />
          {lesson.startsInLabel}
        </span>
      )}

      {/* Description — objective integrated as editorial body */}
      {lesson.objective && (
        <p className={`relative mt-3 text-[14px] leading-relaxed ${bodyText}`}>
          {lesson.objective}
        </p>
      )}

      {/* Logistics — inline, no container */}
      {(lesson.schedule || lesson.teacher || lesson.location) && (
        <ul className={`relative mt-6 space-y-2.5 text-[13px] ${bodyText}`}>
          {lesson.schedule && (
            <li className="flex items-center gap-3">
              <Clock className={`h-3.5 w-3.5 ${mutedText}`} strokeWidth={1.75} />
              <span>{lesson.schedule}</span>
            </li>
          )}
          {lesson.teacher && (
            <li className="flex items-center gap-3">
              <User className={`h-3.5 w-3.5 ${mutedText}`} strokeWidth={1.75} />
              <span>{lesson.teacher}</span>
            </li>
          )}
          {lesson.location && (
            <li className="flex items-center gap-3">
              <MapPin className={`h-3.5 w-3.5 ${mutedText}`} strokeWidth={1.75} />
              <span>{lesson.location}</span>
            </li>
          )}
        </ul>
      )}

      {/* New video chip — bottom of body, single new element */}
      {variantKey === "new_video" && lesson.newVideoLabel && (
        <span
          className="relative mt-6 inline-flex items-center gap-1.5 rounded-full bg-gold-soft/25 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold animate-fade-in"
        >
          <Play className="h-3.5 w-3.5" strokeWidth={2} />
          {lesson.newVideoLabel}
        </span>
      )}

      {/* Unlock hint — divider + typography only */}
      {lesson.unlocks && variantKey !== "stage_completed" && (
        <div className={`relative mt-7 border-t pt-5 ${dividerBorder}`}>
          <p className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${mutedText}`}>
            Al completar desbloquearás
          </p>
          <p
            className={`mt-1.5 text-[15px] italic font-display ${
              v.tone === "dark" ? "text-surface-dark-foreground/95" : "text-foreground/90"
            }`}
          >
            {lesson.unlocks}
          </p>
        </div>
      )}

      {/* Primary action — dominates */}
      <button
        type="button"
        className={`relative mt-8 w-full rounded-full px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.22em] transition-transform active:scale-[0.99] ${ctaClass}`}
      >
        {v.cta}
      </button>

      {attendanceLabel && variantKey === "confirm" && (
        <p className={`relative mt-3 text-center text-[11px] uppercase tracking-[0.18em] ${mutedText}`}>
          Asistencia · {attendanceLabel}
        </p>
      )}

      {/* Secondary actions — auxiliary links, generous breathing room */}
      <div className="relative mt-8 flex items-center justify-between gap-4 text-[12px]">
        <button
          type="button"
          className={`inline-flex items-center gap-1.5 transition-colors ${
            isDark
              ? "text-surface-dark-muted hover:text-surface-dark-foreground"
              : "text-foreground/55 hover:text-foreground"
          }`}
        >
          <span>Ver detalle</span>
          <ArrowRight className="h-3 w-3" strokeWidth={1.75} />
        </button>
        {lesson.resourcesCount ? (
          <button
            type="button"
            className={`inline-flex items-center gap-1.5 transition-colors ${
              isDark
                ? "text-surface-dark-muted hover:text-surface-dark-foreground"
                : "text-foreground/55 hover:text-foreground"
            }`}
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