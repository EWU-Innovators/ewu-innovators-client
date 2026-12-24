import Image from "next/image";
import Link from "next/link";
import { ExternalLink, GitBranch } from "lucide-react";
import type { CssVars, ProjectItem } from "@/types/home.types";
import { stripMarkdown } from "@/utils/stripMarkdown";

interface ProjectCardProps {
  project: ProjectItem & {
    coverImage?: string | null;
    liveUrl?: string | null;
    githubClientUrl?: string | null;
    githubServerUrl?: string | null;
  };
  href?: string;
  className?: string;
}

export function ProjectCard({ project, href, className }: ProjectCardProps) {
  return (
    <article className={`pc group ${className ?? ""}`}>
      {href ? (
        <Link href={href} className="pw relative block !h-[210px] shrink-0">
          {project.coverImage ? (
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              unoptimized
              sizes="(max-width: 900px) 100vw, 33vw"
              className="pv object-cover"
            />
          ) : (
            <div
              className="pv"
              style={{ "--x": project.x, "--y": project.y } as CssVars}
            />
          )}
        </Link>
      ) : (
        <div className="pw relative !h-[210px] shrink-0">
          {project.coverImage ? (
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              unoptimized
              sizes="(max-width: 900px) 100vw, 33vw"
              className="pv object-cover"
            />
          ) : (
            <div
              className="pv"
              style={{ "--x": project.x, "--y": project.y } as CssVars}
            />
          )}
        </div>
      )}
      <div className="pb">
        {href ? (
          <Link href={href}>
            <h4 className="font-d !text-[1.2rem] !leading-[1.35] !font-bold tracking-[-0.02em] text-tx transition-colors group-hover:text-cy">
              {project.title}
            </h4>
          </Link>
        ) : (
          <h4 className="font-d !text-[1.2rem] !leading-[1.35] !font-bold tracking-[-0.02em] text-tx">
            {project.title}
          </h4>
        )}
        {href ? (
          <Link href={href}>
            <p className="line-clamp-3 !text-[0.9rem] !leading-[1.6] text-mut">
              {stripMarkdown(project.description)}
            </p>
          </Link>
        ) : (
          <p className="line-clamp-3 !text-[0.9rem] !leading-[1.6] text-mut">
            {stripMarkdown(project.description)}
          </p>
        )}
        <div className="tags mt-3 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="!px-2.5 !py-1 !text-[11px]"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 ? (
            <span className="!border-cy/35 !bg-cy/15 !px-2.5 !py-1 !text-[11px] !font-semibold !text-cy">
              +{project.tags.length - 4}
            </span>
          ) : null}
        </div>
        {project.liveUrl ||
        project.githubClientUrl ||
        project.githubServerUrl ? (
          <div className="mt-4 flex items-center gap-2">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-cy px-3 py-2 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90"
              >
                <ExternalLink size={13} />
                <span>Live</span>
              </a>
            ) : null}
            {project.githubClientUrl ? (
              <a
                href={project.githubClientUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-sky-400/50 bg-[#11253a] px-3 py-2 font-mo text-xs font-medium text-sky-200 transition-colors hover:bg-[#16314d]"
              >
                <GitBranch size={13} />
                <span>Client</span>
              </a>
            ) : null}
            {project.githubServerUrl ? (
              <a
                href={project.githubServerUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-sky-400/50 bg-[#11253a] px-3 py-2 font-mo text-xs font-medium text-sky-200 transition-colors hover:bg-[#16314d]"
              >
                <GitBranch size={13} />
                <span>Server</span>
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
