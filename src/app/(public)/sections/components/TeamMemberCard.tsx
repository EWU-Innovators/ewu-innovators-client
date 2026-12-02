"use client";

import type { PointerEvent } from "react";
import type { CssVars, TeamMemberItem } from "@/types/home.types";

interface TeamMemberCardProps {
  member: TeamMemberItem;
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <article
      className="mc"
      tabIndex={0}
      style={{ "--ang": member.angle } as CssVars}
      onPointerMove={handlePointerMove}
    >
      <span className="lamp" />
      <i className="beam" />
      <svg
        className="ph"
        viewBox="0 0 200 240"
        role="img"
        aria-label={member.name}
      >
        <circle cx="100" cy="78" r="46" fill="#d6dadd" />
        <path
          d="M14 240c0-58 38-92 86-92s86 34 86 92z"
          fill="#d6dadd"
        />
      </svg>
      <div className="mi">
        <h4>{member.name}</h4>
        <p>{member.role}</p>
        <div className="so">
          <a href={member.githubHref}>github</a>
          <a href={member.linkedinHref}>linkedin</a>
        </div>
      </div>
    </article>
  );
}
