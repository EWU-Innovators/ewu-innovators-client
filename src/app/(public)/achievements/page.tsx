import { PublicAchievementsSection } from "@/app/(public)/achievements/sections/PublicAchievementsSection";

export default function AchievementsPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(rgba(var(--cy-rgb),0.12)_1px,transparent_1px)] bg-size-[24px_24px]">
      <PublicAchievementsSection />
    </div>
  );
}
