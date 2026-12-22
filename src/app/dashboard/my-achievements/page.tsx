import { MyAchievementsSection } from "@/app/dashboard/my-achievements/sections/MyAchievementsSection";

export default function MyAchievementsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          My Achievements
        </h1>
        <p className="text-sm text-mut">
          Submit new achievements and track their approval status.
        </p>
      </header>
      <MyAchievementsSection />
    </div>
  );
}
