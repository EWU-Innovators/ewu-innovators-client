import { MyTeamsSection } from "@/app/dashboard/my-teams/sections/MyTeamsSection";

export default function MyTeamsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          My Teams
        </h1>
        <p className="text-sm text-mut">
          Teams you are currently a member or lead of.
        </p>
      </header>
      <MyTeamsSection />
    </div>
  );
}
