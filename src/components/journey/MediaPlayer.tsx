import { useEffect } from "react";
import { X, Play, Headphones, FileText } from "lucide-react";
import type { ClassResource } from "@/features/journey/data/journey.mock";

type Props = {
  resource: ClassResource | null;
  onClose: () => void;
};

/**
 * Fullscreen media player. Renders as a sibling to the BottomSheet so it
 * sits ABOVE the sheet rather than being nested inside it.
 */
export function MediaPlayer({ resource, onClose }: Props) {
  useEffect(() => {
    if (!resource) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [resource, onClose]);

  if (!resource) return null;

  const Icon =
    resource.kind === "video" ? Play : resource.kind === "audio" ? Headphones : FileText;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={resource.title}
      className="fixed inset-0 z-[60] flex flex-col bg-surface-dark text-surface-dark-foreground"
    >
      <div className="flex items-center justify-between px-5 pt-5">
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-surface-dark-muted">
          {resource.kind === "video" ? "Video" : resource.kind === "audio" ? "Audio" : "Documento"}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/15"
          aria-label="Cerrar reproductor"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
        <div className="grid h-24 w-24 place-items-center rounded-full bg-white/10 ring-1 ring-white/10">
          <Icon className="h-8 w-8 text-gold" strokeWidth={1.5} />
        </div>
        <p className="mt-8 font-display text-[26px] italic leading-tight">{resource.title}</p>
        <p className="mt-2 text-[12px] uppercase tracking-[0.22em] text-surface-dark-muted">
          {resource.duration}
        </p>

        <div className="mt-10 w-full max-w-xs">
          <div className="relative h-[3px] w-full rounded-full bg-white/15">
            <div className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-gold" />
          </div>
          <div className="mt-2 flex justify-between text-[11px] text-surface-dark-muted">
            <span>00:00</span>
            <span>{resource.duration}</span>
          </div>
        </div>
      </div>

      <div className="px-5 pb-10 text-center text-[11px] uppercase tracking-[0.2em] text-surface-dark-muted">
        Reproductor de vista previa
      </div>
    </div>
  );
}