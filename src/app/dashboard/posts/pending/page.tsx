import { PendingApprovalsSection } from "@/app/dashboard/posts/pending/sections/PendingApprovalsSection";

export default function DashboardPendingPostsPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          Pending Approvals
        </h1>
        <p className="mt-1 text-sm text-mut">
          Review, approve, or reject member-submitted posts.
        </p>
      </div>
      <PendingApprovalsSection />
    </div>
  );
}
