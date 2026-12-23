import { Suspense } from "react";
import { ActiveTeamsGrid } from "@/app/(public)/team/sections/components/ActiveTeamsGrid";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { getPublicTeams } from "@/services/team.server";

async function ActiveTeamsLoader() {
  const teams = await getPublicTeams();

  if (teams.length === 0) return null;

  return (
    <div className="mt-20">
      <SectionTitle
        title="Active Teams."
        subtitle="Specialized engineering and research tracks where members collaborate on real projects."
      />

      <ActiveTeamsGrid teams={teams} />
    </div>
  );
}

export function ActiveTeamsSection() {
  return (
    <Suspense fallback={null}>
      <ActiveTeamsLoader />
    </Suspense>
  );
}
