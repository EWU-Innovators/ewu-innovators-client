import { AllMembersSection } from "@/app/dashboard/members/sections/AllMembersSection";

export default function DashboardMembersPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          All Members
        </h1>
        <p className="mt-1 text-sm text-mut">
          Manage member roles, account status, and access.
        </p>
      </div>
      <AllMembersSection />
    </div>
  );
}
