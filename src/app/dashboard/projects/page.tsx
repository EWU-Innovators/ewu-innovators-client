import { AllProjectsSection } from "@/app/dashboard/projects/sections/AllProjectsSection";

export default function DashboardProjectsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          Projects
        </h1>
        <p className="text-sm text-mut">
          Manage published team projects, tags, and repository links.
        </p>
      </header>
      <AllProjectsSection />
    </div>
  );
}
