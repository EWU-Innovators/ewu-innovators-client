import type { Metadata } from "next";
import { ActiveTeamsSection } from "@/app/(public)/team/sections/ActiveTeamsSection";
import { CoreTeamSection } from "@/app/(public)/team/sections/CoreTeamSection";

export const metadata: Metadata = {
  title: "Our Team — EWU Innovators",
  description: "Meet the core team and leads behind EWU Innovators.",
};

export default function OurTeamPage() {
  return (
    <section className="min-h-screen bg-[radial-gradient(rgba(var(--cy-rgb),0.12)_1px,transparent_1px)] bg-size-[24px_24px] px-[var(--pad)] pt-28 pb-20">
      <CoreTeamSection />
      <ActiveTeamsSection />
    </section>
  );
}
