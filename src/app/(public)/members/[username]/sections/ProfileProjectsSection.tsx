"use client";

import { FolderGit2 } from "lucide-react";
import { useFeaturedProjects } from "@/hooks/queries/useMemberProjects";
import type { ProfileProjectItem } from "@/types/profile.types";
import { stripMarkdown } from "@/utils/stripMarkdown";

interface ProfileProjectsSectionProps {
  projects: ProfileProjectItem[];
  userId?: string;
}

export function ProfileProjectsSection({
  projects: _initialProjects,
  userId,
}: ProfileProjectsSectionProps) {
  const { data: featuredProjects = [], isLoading } =
    useFeaturedProjects(userId);

  return (
    <section className="py-8 px-[var(--pad)]">
      <div className="mx-auto max-w-5xl">
        <div className="mb-5 flex items-center justify-between border-b border-white/8 pb-3">
          <h2 className="font-d text-xl font-bold tracking-tight text-tx sm:text-2xl">
            Projects
          </h2>
          <span className="font-mo text-xs text-mut">
            {featuredProjects.length} featured
          </span>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-36 animate-pulse rounded-2xl border border-white/10 bg-[#06101a]"
              />
            ))}
          </div>
        ) : featuredProjects.length === 0 ? (
          <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-[#06101a]/60 px-5 py-6 text-sm text-mut">
            <FolderGit2
              size={18}
              className="text-cy shrink-0"
              aria-hidden="true"
            />
            <span>No featured projects published yet.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="rounded-2xl border border-white/10 bg-[#06101a] p-5 transition-colors duration-300 hover:border-cl"
              >
                <h3 className="font-d text-lg font-bold text-tx">
                  {project.title}
                </h3>
                {project.description ? (
                  <p className="mt-2 text-sm leading-relaxed text-[#9cb3cb]">
                    {stripMarkdown(project.description)}
                  </p>
                ) : null}
                {project.tags && project.tags.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-cl px-2.5 py-0.5 font-mo text-[0.7rem] text-cy"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 ? (
                      <span className="rounded-full border border-cy/35 bg-cy/10 px-2.5 py-0.5 font-mo text-[0.7rem] font-semibold text-cy">
                        +{project.tags.length - 3}
                      </span>
                    ) : null}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
