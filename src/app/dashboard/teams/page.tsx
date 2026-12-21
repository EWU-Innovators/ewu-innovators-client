import { AllTeamsSection } from "@/app/dashboard/teams/sections/AllTeamsSection";

export default function DashboardTeamsPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          All Teams
        </h1>
        <p className="mt-1 text-sm text-mut">
          Create and manage club tracks, leads, and team members.
        </p>
      </div>
      <AllTeamsSection />
    </div>
  );
}
