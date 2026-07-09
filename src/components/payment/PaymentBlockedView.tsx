type Props = {
  completedCount: number;
  currentStageName: string;
  onRegularize?: () => void;
  onContact?: () => void;
};

/**
 * Replaces the journey when the payment is overdue. Tone is exclusively
 * "temporarily paused" — never punitive.
 */
export function PaymentBlockedView({
  completedCount,
  currentStageName,
  onRegularize,
  onContact,
}: Props) {
  return (
    <section className="mx-5 mt-6 flex flex-col items-center rounded-3xl bg-card px-6 py-14 text-center shadow-[var(--shadow-soft)]">
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-olive-soft">
        Tu camino está en pausa
      </p>
      <h2 className="mt-3 font-display text-[28px] italic leading-[1.1] text-foreground">
        Renueva tu suscripción para continuar
      </h2>
      <p className="mt-6 text-[13px] leading-relaxed text-muted-foreground">
        Llevas {completedCount} clases completadas · Etapa {currentStageName} en curso
      </p>

      <button
        type="button"
        onClick={onRegularize}
        className="mt-10 w-full max-w-xs rounded-full bg-gold px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-foreground transition-transform active:scale-[0.99]"
      >
        Regularizar pago
      </button>
      <button
        type="button"
        onClick={onContact}
        className="mt-4 text-[12px] text-foreground/60 underline-offset-4 hover:underline"
      >
        Contactar a la academia
      </button>
    </section>
  );
}
