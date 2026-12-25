import { TeamMemberCard } from "@/app/(public)/sections/components/TeamMemberCard";
import type { TeamShowcaseItem } from "@/types/team-showcase.types";

interface AboutLeadershipSectionProps {
  members: TeamShowcaseItem[];
}

export function AboutLeadershipSection({
  members,
}: AboutLeadershipSectionProps) {
  if (members.length === 0) return null;

  return (
    <section id="team" className="px-[var(--pad)] py-[clamp(70px,10vw,120px)]">
      <div className="mx-auto max-w-6xl">
        <span className="mb-3 inline-flex items-center gap-2.5 font-mo text-xs text-mut">
          <span className="h-1.5 w-1.5 rounded-full bg-cy shadow-[0_0_8px_var(--cy)]" />
          Who runs it
        </span>
        <h2 className="sh">Meet Our Team.</h2>

        <div className="mt-12 grid grid-cols-1 gap-[18px] sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {members.map((member, idx) => (
            <TeamMemberCard
              key={member.id}
              member={{
                ...member,
                profile: {
                  ...member.profile,
                  designation: member.profile.designation ?? "Team Member",
                },
              }}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
