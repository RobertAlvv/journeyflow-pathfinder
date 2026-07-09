import { useEffect, useState } from "react";
import { AlertCircle, X } from "lucide-react";

type Props = {
  daysUntilDue: number;
  onDismiss?: () => void;
  onRegularize?: () => void;
};

/**
 * Persistent contextual banner between the sticky header and the journey.
 * Non-dismissible when daysUntilDue <= 2.
 */
export function PaymentBanner({ daysUntilDue, onDismiss, onRegularize }: Props) {
  const [dismissed, setDismissed] = useState(false);
  const canDismiss = daysUntilDue > 2;

  useEffect(() => {
    setDismissed(false);
  }, [daysUntilDue]);

  if (dismissed) return null;

  const copy =
    daysUntilDue <= 0
      ? "Tu cuota vence hoy · Renueva para no interrumpir tu camino"
      : daysUntilDue <= 3
        ? `Tu cuota vence en ${daysUntilDue} ${daysUntilDue === 1 ? "día" : "días"} · Renueva para no interrumpir tu camino`
        : `Tu cuota vence en ${daysUntilDue} días`;

  return (
    <div
      role="status"
      className="flex items-center gap-3 px-5 py-3"
      style={{
        background:
          "linear-gradient(90deg, oklch(0.62 0.12 42 / 0.14), oklch(0.62 0.12 42 / 0.04))",
        color: "var(--state-clay)",
      }}
    >
      <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={2} />
      <p className="min-w-0 flex-1 text-[12px] leading-snug">{copy}</p>
      <button
        type="button"
        onClick={onRegularize}
        className="shrink-0 rounded-full bg-[color:var(--state-clay)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--background)]"
      >
        Regularizar
      </button>
      {canDismiss && (
        <button
          type="button"
          aria-label="Ocultar aviso"
          onClick={() => {
            setDismissed(true);
            onDismiss?.();
          }}
          className="shrink-0 rounded-full p-1 opacity-70 transition-opacity hover:opacity-100"
        >
          <X className="h-4 w-4" strokeWidth={2} />
        </button>
      )}
    </div>
  );
}