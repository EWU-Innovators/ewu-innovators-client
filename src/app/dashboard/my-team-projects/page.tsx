import { MyTeamProjectsSection } from "@/app/dashboard/my-team-projects/sections/MyTeamProjectsSection";

export default function MyTeamProjectsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          My Team Projects
        </h1>
        <p className="text-sm text-mut">
          Submit team projects and track their approval status.
        </p>
      </header>
      <MyTeamProjectsSection />
    </div>
  );
}
