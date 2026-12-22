import { PendingProjectsSection } from "@/app/dashboard/projects/pending/sections/PendingProjectsSection";

export default function PendingProjectsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          Pending Projects
        </h1>
        <p className="text-sm text-mut">
          Review, approve, or reject submitted team projects.
        </p>
      </header>
      <PendingProjectsSection />
    </div>
  );
}
