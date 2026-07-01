import { createFileRoute } from "@tanstack/react-router";
import { PensumScreen } from "@/features/journey/components/PensumScreen";

export const Route = createFileRoute("/")({
  component: PensumScreen,
});
