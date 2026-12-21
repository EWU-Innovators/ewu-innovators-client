import { Suspense } from "react";
import Image from "next/image";
import { Layers } from "lucide-react";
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

export function ActiveTeamsSection() {
  return (
    <Suspense fallback={null}>
      <ActiveTeamsLoader />
    </Suspense>
  );
}
