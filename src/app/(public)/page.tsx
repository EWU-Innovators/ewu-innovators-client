import { Suspense } from "react";
import { AchievementsSection } from "@/app/(public)/sections/AchievementsSection";
import { CinematicIntro } from "@/app/(public)/sections/CinematicIntro";
import { GameZonePromoModal } from "@/app/(public)/sections/components/GameZonePromoModal";
import { ContactSection } from "@/app/(public)/sections/ContactSection";
import { DomainsSection } from "@/app/(public)/sections/DomainsSection";
import { FaqSection } from "@/app/(public)/sections/FaqSection";
import { HeroSection } from "@/app/(public)/sections/HeroSection";
import { TechStackSection } from "@/app/(public)/sections/TechStackSection";
import { ManifestoStatsSection } from "@/app/(public)/sections/ManifestoStatsSection";
import { MarqueeSection } from "@/app/(public)/sections/MarqueeSection";
import { ParallaxLabSection } from "@/app/(public)/sections/ParallaxLabSection";
import { PostsSection } from "@/app/(public)/sections/PostsSection";
import { ProjectsSection } from "@/app/(public)/sections/ProjectsSection";
import { SecurityTerminalSection } from "@/app/(public)/sections/SecurityTerminalSection";
import { TeamSection } from "@/app/(public)/sections/TeamSection";
import { ScrollFocusObserver } from "@/components/shared/ScrollFocusObserver";
import { getTeamShowcase } from "@/services/team.server";

async function TeamSectionLoader() {
  const teamMembers = await getTeamShowcase();
  return <TeamSection members={teamMembers} />;
}

export default function HomePage() {
  return (
    <>
      <ScrollFocusObserver />
      <CinematicIntro />
      <GameZonePromoModal />
      <HeroSection />
      <MarqueeSection />
      <ManifestoStatsSection />
      <DomainsSection />
      <Suspense fallback={null}>
        <TeamSectionLoader />
      </Suspense>
      <SecurityTerminalSection />
      <ParallaxLabSection />
      <ProjectsSection />
      <AchievementsSection />
      <TechStackSection />
      <PostsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
