import { AllAchievementsSection } from "@/app/dashboard/achievements/sections/AllAchievementsSection";

export default function DashboardAchievementsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          Achievements
        </h1>
        <p className="text-sm text-mut">
          Manage club achievements, awards, and competition milestones.
        </p>
      </header>
      <AllAchievementsSection />
    </div>
  );
}
