import type { Metadata } from "next";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { GameZoneIntro } from "@/app/(public)/gamezone/sections/GameZoneIntro";
import { GameZoneSection } from "@/app/(public)/gamezone/sections/GameZoneSection";

export const metadata: Metadata = {
  title: "Game Zone — EWU Innovators",
  description: "Games built by EWU Innovators. Pick one and play it here.",
};

export default function GameZonePage() {
  return (
    <>
      <GameZoneIntro />
      <section className="min-h-screen px-[var(--pad)] pt-28 pb-20">
        <SectionTitle
          as="h1"
          title="Game Zone."
          highlight="Zone"
          subtitle="Games built by EWU Innovators. Pick one and play it here."
        />
        <GameZoneSection />
      </section>
    </>
  );
}
