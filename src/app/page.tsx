import { notFound } from "next/navigation";
import { KitLandingRenderer } from "@/landings-kit/KitLandingRenderer";
import { loadKitLandingSpec } from "@/landings-kit/loader";

export default function HomePage() {
  const spec = loadKitLandingSpec("ai-tasks");
  if (!spec) notFound();
  return <KitLandingRenderer spec={spec} />;
}
