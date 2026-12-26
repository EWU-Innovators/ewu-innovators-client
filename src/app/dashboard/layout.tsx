import type { ReactNode } from "react";
import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { EmailVerifyBanner } from "@/components/shared/EmailVerifyBanner";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-bg text-tx">
      <DashboardSidebar />
      <main className="min-w-0 p-6 pt-18 md:ml-[272px] md:p-8 md:pr-12">
        <EmailVerifyBanner />
        {children}
      </main>
    </div>
  );
}
