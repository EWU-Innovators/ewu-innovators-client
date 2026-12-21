import { InviteMemberSection } from "@/app/dashboard/invite/sections/InviteMemberSection";

export default function DashboardInvitePage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          Invite Member
        </h1>
        <p className="mt-1 text-sm text-mut">
          Send an invitation email with a pre-assigned designation.
        </p>
      </div>
      <InviteMemberSection />
    </div>
  );
}
