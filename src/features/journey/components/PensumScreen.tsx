import { useMemo } from "react";
import { program } from "../data/program.mock";
import { buildJourneyNodes } from "../lib/buildJourneyNodes";
import { useActiveStage } from "../lib/useActiveStage";
import { StickyHeader } from "./StickyHeader";
import { Journey } from "./Journey";
import { BottomNav } from "./BottomNav";

export function PensumScreen() {
  const nodes = useMemo(() => buildJourneyNodes(program), []);
  const { activeStageId, register } = useActiveStage(nodes);

  return (
    <div className="relative mx-auto flex min-h-screen max-w-md flex-col bg-background">
      <StickyHeader program={program} activeStageId={activeStageId} streak={12} />

      <main className="relative flex-1 px-3 pb-10 pt-4">
        <Journey nodes={nodes} registerNode={register} program={program} />

        <p className="mt-10 text-center text-[10px] font-semibold uppercase tracking-[0.28em] text-muted-foreground/70">
          Fin del camino visible
        </p>
      </main>

      <BottomNav />
    </div>
  );
}