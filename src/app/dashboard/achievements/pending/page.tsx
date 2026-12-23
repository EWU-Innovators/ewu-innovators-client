import { PendingAchievementsSection } from "@/app/dashboard/achievements/pending/sections/PendingAchievementsSection";

export default function PendingAchievementsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          Pending Achievements
        </h1>
        <p className="text-sm text-mut">
          Review, approve, or reject submitted achievements.
        </p>
      </header>
      <PendingAchievementsSection />
    </div>
  );
}
