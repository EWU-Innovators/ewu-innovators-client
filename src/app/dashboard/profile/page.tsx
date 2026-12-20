import { ProfileEditSection } from "@/app/dashboard/profile/sections/ProfileEditSection";
import { ProfileMediaSection } from "@/app/dashboard/profile/sections/ProfileMediaSection";

export default function DashboardProfilePage() {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          My Profile
        </h1>
        <p className="mt-1 text-sm text-mut">
          Manage your public profile details, skills, and social links.
        </p>
      </div>
      <div className="space-y-6">
        <ProfileMediaSection />
        <ProfileEditSection />
      </div>
    </div>
  );
}
