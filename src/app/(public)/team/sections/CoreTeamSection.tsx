import { Suspense } from "react";
import { Users } from "lucide-react";
import { TeamMemberCard } from "@/app/(public)/sections/components/TeamMemberCard";
import { TeamCardsScrollActive } from "@/app/(public)/team/sections/components/TeamCardsScrollActive";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { getTeamShowcase } from "@/services/team.server";

async function TeamGridLoader() {
  const members = await getTeamShowcase();

  if (members.length === 0) {
    return (
      <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-[#06101a]/70 px-6 py-20 text-center">
        <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cy">
          <Users size={22} />
        </div>
        <h2 className="font-d text-lg font-bold text-tx">
          No team members listed yet
        </h2>
        <p className="mt-1 max-w-sm text-sm text-mut">
          Check back soon to meet the EWU Innovators team.
        </p>
      </div>
    );
  }

  return (
    <TeamCardsScrollActive>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {members.map((member, index) => (
          <TeamMemberCard key={member.id} member={member} index={index} />
        ))}
      </div>
    </TeamCardsScrollActive>
  );
}

export function CoreTeamSection() {
  return (
    <div>
      <SectionTitle
        title="Our Team."
        subtitle="Meet the builders, researchers, and organizers driving EWU Innovators forward."
      />

      <Suspense
        fallback={
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="relative aspect-[3/4] animate-pulse overflow-hidden rounded-[20px] border border-white/8 bg-[#06101a]"
              >
                <div className="absolute inset-x-5 bottom-5 space-y-2.5">
                  <div className="h-5 w-2/3 rounded bg-white/10" />
                  <div className="h-3.5 w-1/2 rounded bg-white/5" />
                  <div className="flex gap-2 pt-1">
                    <div className="h-5 w-16 rounded-full bg-white/10" />
                    <div className="h-5 w-20 rounded-full bg-white/10" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        }
      >
        <TeamGridLoader />
      </Suspense>
    </div>
  );
}
