import { useMemo } from "react";
import { program } from "../data/program.mock";
import { buildJourneyNodes } from "../lib/buildJourneyNodes";
import { useActiveStage } from "../lib/useActiveStage";
import { StickyHeader } from "./StickyHeader";
import { Journey } from "./Journey";
import { BottomNav } from "./BottomNav";
import { FloatingActions } from "./FloatingActions";
import { ChevronDown } from "lucide-react";

export function PensumScreen() {
  const nodes = useMemo(() => buildJourneyNodes(program), []);
  const { activeStageId, register } = useActiveStage(nodes);

  return (
    <div className="relative mx-auto flex min-h-screen max-w-md flex-col bg-background">
      <StickyHeader program={program} activeStageId={activeStageId} streak={7} />

      <main className="relative flex-1 px-2 pb-8 pt-2">
        <Journey nodes={nodes} registerNode={register} />

        <div className="mt-6 flex flex-col items-center gap-1 text-muted-foreground">
          <p className="text-[12px]">Desliza para explorar tu camino</p>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </div>
      </main>

      <FloatingActions />
      <BottomNav />
    </div>
  );
}