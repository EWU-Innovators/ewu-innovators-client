import { SectionTitle } from "@/components/shared/SectionTitle";
import { PublicAchievementsSection } from "@/app/(public)/achievements/sections/PublicAchievementsSection";

export default function AchievementsPage() {
  return (
    <section className="min-h-screen bg-[radial-gradient(rgba(var(--cy-rgb),0.12)_1px,transparent_1px)] bg-size-[24px_24px] px-[var(--pad)] pt-28 pb-20">
      <SectionTitle
        title="Achievements."
        highlight="Achievements"
        subtitle="Contests, finals, and milestones from EWU Innovators."
      />
      <PublicAchievementsSection />
    </section>
  );
}
