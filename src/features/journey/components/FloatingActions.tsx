import { Map, Target } from "lucide-react";

export function FloatingActions() {
  return (
    <>
      <button
        type="button"
        aria-label="Mapa"
        className="fixed bottom-24 left-4 z-20 grid h-14 w-14 place-items-center rounded-full bg-card text-foreground shadow-[var(--shadow-lifted)] ring-1 ring-border/60"
      >
        <div className="flex flex-col items-center">
          <Map className="h-5 w-5" />
          <span className="mt-0.5 text-[9px] uppercase tracking-widest text-muted-foreground">
            Mapa
          </span>
        </div>
      </button>
      <button
        type="button"
        aria-label="Meta"
        className="fixed bottom-24 right-4 z-20 grid h-14 w-14 place-items-center rounded-full bg-card text-foreground shadow-[var(--shadow-lifted)] ring-1 ring-border/60"
      >
        <div className="flex flex-col items-center">
          <Target className="h-5 w-5" />
          <span className="mt-0.5 text-[9px] uppercase tracking-widest text-muted-foreground">
            Meta
          </span>
        </div>
      </button>
    </>
  );
}