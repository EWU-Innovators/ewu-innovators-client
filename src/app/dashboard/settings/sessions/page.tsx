import { SessionsSection } from "@/app/dashboard/settings/sessions/sections/SessionsSection";

export default function LoggedInSessionsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          Where I am logged in
        </h1>
        <p className="text-sm text-mut">
          View all active devices and revoke sessions you don&apos;t recognize.
        </p>
      </header>
      <SessionsSection />
    </div>
  );
}
