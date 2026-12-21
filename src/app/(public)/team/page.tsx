import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Layers, Users } from "lucide-react";
import { TeamMemberCard } from "@/app/(public)/sections/components/TeamMemberCard";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { getPublicTeams, getTeamShowcase } from "@/services/team.server";

export const metadata: Metadata = {
  title: "Our Team — EWU Innovators",
  description: "Meet the core team and leads behind EWU Innovators.",
};

async function TeamGridLoader() {
  const members = await getTeamShowcase();

  if (members.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-[#06101a]/70 px-6 py-20 text-center">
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
    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {members.map((member) => (
        <TeamMemberCard key={member.id} member={member} />
      ))}
    </div>
  );
}

async function ActiveTeamsLoader() {
  const teams = await getPublicTeams();

  if (teams.length === 0) return null;

  return (
    <div className="mt-20">
      <SectionTitle
        title="Active Teams."
        subtitle="Specialized engineering and research tracks where members collaborate on real projects."
      />

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {teams.map((team) => (
          <article
            key={team.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] transition-all duration-300 hover:border-cy/40 hover:shadow-[0_12px_36px_-12px_rgba(var(--cy-rgb),0.18)]"
          >
            <div className="relative h-40 w-full overflow-hidden border-b border-white/10 bg-[#040a12]">
              {team.coverImage ? (
                <Image
                  src={team.coverImage}
                  alt={team.name}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_30%,rgba(var(--cy-rgb),0.2),transparent_65%)] text-mut">
                  <Layers size={26} />
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-d text-lg font-bold text-tx">{team.name}</h3>
              {team.description ? (
                <p className="mt-1.5 line-clamp-3 text-sm text-[#9cb3cb]">
                  {team.description}
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function OurTeamPage() {
  return (
    <section className="px-[var(--pad)] pt-28 pb-20">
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
                className="aspect-[3/4] animate-pulse rounded-[20px] border border-white/8 bg-[#06101a]"
              />
            ))}
          </div>
        }
      >
        <TeamGridLoader />
      </Suspense>

      <Suspense fallback={null}>
        <ActiveTeamsLoader />
      </Suspense>

      {/* Join / Collaboration CTA */}
      <div className="mt-20 rounded-3xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] p-8 text-center sm:p-10">
        <p className="font-mo text-xs font-semibold tracking-widest text-cy uppercase">
          Collaborate With Us
        </p>
        <h2 className="mt-2 font-d text-2xl font-bold text-tx sm:text-3xl">
          Interested in joining or partnering?
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-mut">
          Reach out to our team for project collaborations, workshops, or
          membership inquiries.
        </p>
        <Link
          href="/#contact"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cy px-5 py-2.5 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90"
        >
          <span>Get in Touch</span>
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </section>
  );
}
