import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  /** Height of the sheet as a viewport height fraction. Default 0.85. */
  heightVh?: number;
  children: ReactNode;
  /** aria label for the dialog wrapper */
  ariaLabel?: string;
};

/**
 * Reusable bottom sheet. Dismissible via:
 *  - Swipe-down gesture on the handle / sheet header area (touch + pointer)
 *  - Tap on the backdrop
 *  - Escape key
 * The sheet does NOT nest other sheets. Media playback happens fullscreen
 * above the sheet by rendering `MediaPlayer` as a sibling in the DOM.
 */
export function BottomSheet({
  open,
  onClose,
  heightVh = 0.85,
  children,
  ariaLabel = "Detalle",
}: Props) {
  const [dragY, setDragY] = useState(0);
  const startYRef = useRef<number | null>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setDragY(0);
  }, [open]);

  const onPointerDown = (e: React.PointerEvent) => {
    startYRef.current = e.clientY;
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (startYRef.current == null) return;
    const dy = e.clientY - startYRef.current;
    if (dy > 0) setDragY(dy);
  };
  const onPointerUp = () => {
    if (startYRef.current == null) return;
    const threshold = 120;
    if (dragY > threshold) {
      onClose();
    }
    setDragY(0);
    startYRef.current = null;
  };

  return (
    <div
      aria-hidden={!open}
      className={
        "fixed inset-0 z-50 " +
        (open ? "pointer-events-auto" : "pointer-events-none")
      }
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Cerrar"
        onClick={onClose}
        className={
          "absolute inset-0 bg-black/40 transition-opacity duration-200 " +
          (open ? "opacity-100" : "opacity-0")
        }
      />
      {/* Sheet */}
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        className={
          "absolute inset-x-0 bottom-0 mx-auto flex max-w-md flex-col overflow-hidden rounded-t-[28px] bg-background shadow-[0_-20px_60px_-30px_rgba(0,0,0,0.35)] transition-transform duration-300 ease-out " +
          (open ? "translate-y-0" : "translate-y-full")
        }
        style={{
          height: `${heightVh * 100}vh`,
          transform: open
            ? `translateY(${dragY}px)`
            : undefined,
          transitionDuration: dragY > 0 ? "0ms" : undefined,
        }}
      >
        {/* Drag zone (handle + top padding) */}
        <div
          className="cursor-grab select-none pt-3 pb-2 active:cursor-grabbing"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <div className="mx-auto h-1.5 w-10 rounded-full bg-foreground/15" />
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain">{children}</div>
      </div>
    </div>
  );
}