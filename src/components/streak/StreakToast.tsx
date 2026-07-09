import { useEffect, useState } from "react";
import { Flame } from "lucide-react";

type Props = { show: boolean; onDone?: () => void; message?: string };

export function StreakToast({
  show,
  onDone,
  message = "5 clases seguidas · Vas fuerte",
}: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!show) return;
    setVisible(true);
    const t = window.setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, 4000);
    return () => window.clearTimeout(t);
  }, [show, onDone]);

  return (
    <div
      aria-live="polite"
      className={
        "pointer-events-none fixed left-1/2 top-24 z-40 -translate-x-1/2 transition-all duration-300 " +
        (visible ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0")
      }
    >
      <div className="inline-flex items-center gap-2 rounded-full bg-surface-dark px-4 py-2.5 text-[12px] text-surface-dark-foreground shadow-[var(--shadow-lifted)]">
        <Flame className="h-3.5 w-3.5 text-gold" strokeWidth={1.75} fill="currentColor" />
        <span>{message}</span>
      </div>
    </div>
  );
}
