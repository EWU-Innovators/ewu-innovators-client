import { AccountInfoSection } from "@/app/dashboard/settings/account/sections/AccountInfoSection";

export default function AccountInformationPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          Account Information
        </h1>
        <p className="text-sm text-mut">
          View your account details and active session metadata.
        </p>
      </header>
      <AccountInfoSection />
    </div>
  );
}
