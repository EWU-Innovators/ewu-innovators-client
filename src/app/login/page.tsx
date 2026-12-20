import { Suspense } from "react";
import { LoginFormSection } from "@/app/login/sections/LoginFormSection";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-bg px-4 py-12 text-tx bg-[radial-gradient(rgba(var(--cy-rgb),0.12)_1px,transparent_1px)] bg-size-[24px_24px]">
      <Suspense fallback={null}>
        <LoginFormSection />
      </Suspense>
    </main>
  );
}
