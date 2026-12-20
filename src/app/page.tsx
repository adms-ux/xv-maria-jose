import { SceneHero } from "@/components/SceneHero";
import { SceneMemories } from "@/components/SceneMemories";
import { SceneCeremony } from "@/components/SceneCeremony";
import { SceneClosing } from "@/components/SceneClosing";

export default function Home() {
  return (
    <div className="min-h-dvh w-full bg-champagne">
      <main className="relative mx-auto w-full max-w-[430px] overflow-x-clip bg-ivory shadow-2xl touch-pan-y">
        <SceneHero />
        <SceneMemories />
        <SceneCeremony />
        <SceneClosing />
      </main>
    </div>
  );
}
