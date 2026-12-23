import { ChangePasswordSection } from "@/app/dashboard/settings/change-password/sections/ChangePasswordSection";

export default function ChangePasswordPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          Change Password
        </h1>
        <p className="text-sm text-mut">
          Update your password and manage your active session.
        </p>
      </header>
      <ChangePasswordSection />
    </div>
  );
}
