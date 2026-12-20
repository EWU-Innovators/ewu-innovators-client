import { MyProjectsSection } from "@/app/dashboard/my-projects/sections/MyProjectsSection";

export default function DashboardProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          My Projects
        </h1>
        <p className="mt-1 text-sm text-mut">
          Add, edit, feature, or remove your personal projects.
        </p>
      </div>
      <MyProjectsSection />
    </div>
  );
}
