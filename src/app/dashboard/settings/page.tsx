import { SettingsSection } from "@/app/dashboard/settings/sections/SettingsSection";

export default function DashboardSettingsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          Settings
        </h1>
        <p className="text-sm text-mut">
          Manage your account security, password, and active session.
        </p>
      </header>
      <SettingsSection />
    </div>
  );
}
