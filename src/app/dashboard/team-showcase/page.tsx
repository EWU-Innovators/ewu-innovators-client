import { TeamShowcaseSection } from "@/app/dashboard/team-showcase/sections/TeamShowcaseSection";

export default function DashboardTeamShowcasePage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          Team Showcase
        </h1>
        <p className="mt-1 text-sm text-mut">
          Manage featured members, display order, and showcase photos.
        </p>
      </div>
      <TeamShowcaseSection />
    </div>
  );
}
