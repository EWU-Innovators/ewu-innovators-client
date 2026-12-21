import type { Metadata } from "next";
import { ActiveTeamsSection } from "@/app/(public)/team/sections/ActiveTeamsSection";
import { CoreTeamSection } from "@/app/(public)/team/sections/CoreTeamSection";
import { TeamCtaSection } from "@/app/(public)/team/sections/TeamCtaSection";

export const metadata: Metadata = {
  title: "Our Team — EWU Innovators",
  description: "Meet the core team and leads behind EWU Innovators.",
};

export default function OurTeamPage() {
  return (
    <section className="px-[var(--pad)] pt-28 pb-20">
      <CoreTeamSection />
      <ActiveTeamsSection />
      <TeamCtaSection />
    </section>
  );
}
