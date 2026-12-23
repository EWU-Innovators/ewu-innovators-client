import Image from "next/image";
import Link from "next/link";
import type { CssVars, TeamShowcaseMember } from "@/types/home.types";

const ANGLES = ["-4deg", "3deg", "-5deg", "4deg", "-3deg", "5deg"];

interface TeamMemberCardProps {
  member: TeamShowcaseMember;
  index: number;
}

export function TeamMemberCard({ member, index }: TeamMemberCardProps) {
  const github = member.profile.socialLinks?.github;
  const linkedin = member.profile.socialLinks?.linkedin;

  return (
    <article
      className="mc group relative aspect-4/5 overflow-hidden isolate bg-[#050505] border border-white/14 rounded-[6px_26px_6px_6px] transition-[border-color,box-shadow] duration-500 hover:border-cl hover:shadow-[0_30px_70px_-40px_rgba(var(--cy-rgb),0.55)] focus-visible:border-cl focus-visible:shadow-[0_30px_70px_-40px_rgba(var(--cy-rgb),0.55)] [&.in-view]:border-cl [&.in-view]:shadow-[0_30px_70px_-40px_rgba(var(--cy-rgb),0.55)]"
      tabIndex={0}
      style={{ "--ang": ANGLES[index % ANGLES.length] } as CssVars}
    >
      <span className="absolute top-0 left-1/2 -translate-x-1/2 w-[54px] h-[5px] rounded-b-[4px] bg-white/18 transition-[background-color,box-shadow] duration-500 group-hover:bg-cy group-hover:shadow-[0_0_22px_4px_rgba(var(--cy-rgb),0.7)] group-focus-visible:bg-cy group-focus-visible:shadow-[0_0_22px_4px_rgba(var(--cy-rgb),0.7)] group-[.in-view]:bg-cy group-[.in-view]:shadow-[0_0_22px_4px_rgba(var(--cy-rgb),0.7)]" />

      <i
        aria-hidden="true"
        className="pointer-events-none absolute top-[5px] left-1/2 -translate-x-1/2 w-[150%] h-[82%] opacity-0 transition-opacity duration-500 [clip-path:polygon(44%_0,56%_0,100%_100%,0_100%)] bg-linear-to-b from-[rgba(var(--cy-rgb),0.45)] via-[rgba(var(--cy-rgb),0.1)] via-60% to-transparent group-hover:opacity-100 group-focus-visible:opacity-100 group-[.in-view]:opacity-100"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 flex -translate-y-6 items-center justify-center"
      >
        <Image
          src="/images/logo.png"
          alt=""
          width={220}
          height={220}
          className="h-52 w-52 object-contain brightness-0 invert opacity-15 transition-opacity duration-500 group-hover:opacity-0 group-focus-visible:opacity-0 group-[.in-view]:opacity-0"
        />
        <Image
          src="/images/neon-logo.png"
          alt=""
          width={220}
          height={220}
          className="absolute h-52 w-52 object-contain opacity-0 transition-opacity duration-500 group-hover:opacity-35 group-focus-visible:opacity-35 group-[.in-view]:opacity-35"
        />
      </div>

      <Image
        src={member.image}
        alt={member.profile.fullName}
        width={400}
        height={500}
        sizes="(max-width: 720px) 100vw, (max-width: 1120px) 33vw, 25vw"
        quality={85}
        className="absolute bottom-2 left-1/2 -translate-x-1/2 h-[86%] w-auto max-w-[94%] object-contain object-top brightness-[0.92] drop-shadow-[0_0_0_rgba(var(--cy-rgb),0)] transition-[filter] duration-600 group-hover:brightness-[1.06] group-hover:drop-shadow-[0_0_28px_rgba(var(--cy-rgb),0.45)] group-focus-visible:brightness-[1.06] group-focus-visible:drop-shadow-[0_0_28px_rgba(var(--cy-rgb),0.45)] group-[.in-view]:brightness-[1.06] group-[.in-view]:drop-shadow-[0_0_28px_rgba(var(--cy-rgb),0.45)]"
      />

      <Link
        href={`/members/${member.profile.username}`}
        aria-label={`View ${member.profile.fullName}'s profile`}
        className="absolute inset-0 z-1"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-2 px-4 pt-[54px] pb-4 bg-linear-to-b from-transparent to-black to-72%">
        <h4 className="font-bold text-[0.94rem] font-d tracking-[-0.02em] text-tx">
          {member.profile.fullName}
        </h4>
        <p className="mt-[3px] text-[0.82rem] text-mut">
          {member.profile.designation}
        </p>
        <div className="pointer-events-auto relative z-3 mt-2.5 flex gap-1.5">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[0.68rem] font-mo px-2.5 py-1 border border-white/20 rounded-full text-mut transition-colors duration-300 hover:text-cy hover:border-cl"
          >
            github
          </a>

          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[0.68rem] font-mo px-2.5 py-1 border border-white/20 rounded-full text-mut transition-colors duration-300 hover:text-cy hover:border-cl"
          >
            linkedin
          </a>
        </div>
      </div>
    </article>
  );
}
