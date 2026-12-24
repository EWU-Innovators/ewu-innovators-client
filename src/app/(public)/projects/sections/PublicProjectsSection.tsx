"use client";

import { useState } from "react";
import { FolderGit2 } from "lucide-react";
import { ProjectCard } from "@/app/(public)/sections/components/ProjectCard";
import { useLenisScroll } from "@/components/providers/LenisProvider";
import { PaginationBar } from "@/components/shared/PaginationBar";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { usePublishedTeamProjects } from "@/hooks/queries/useTeamProjects";

const ITEMS_PER_PAGE = 6;

export function PublicProjectsSection() {
  const { scrollTo } = useLenisScroll();
  const { data: projects = [], isLoading } = usePublishedTeamProjects();
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(projects.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedItems = projects.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE,
  );

  const goToPage = (page: number) => {
    setCurrentPage(page);
    scrollTo(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="px-[var(--pad)] pt-28 pb-20">
      <SectionTitle
        title="Projects."
        highlight="Projects"
        subtitle="Real-world software, hardware, and AI projects built by EWU Innovators."
      />

      {isLoading ? (
        <div className="mt-10 grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="flex flex-col overflow-hidden rounded-[20px] border border-white/10 bg-[#06101a]"
            >
              <div className="h-[210px] w-full animate-pulse border-b border-white/10 bg-white/5" />
              <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="h-5 w-3/4 animate-pulse rounded bg-white/10" />
                <div className="space-y-1.5">
                  <div className="h-3.5 w-full animate-pulse rounded bg-white/5" />
                  <div className="h-3.5 w-full animate-pulse rounded bg-white/5" />
                  <div className="h-3.5 w-2/3 animate-pulse rounded bg-white/5" />
                </div>
                <div className="flex gap-1.5 pt-1">
                  <div className="h-5 w-14 animate-pulse rounded-md bg-white/5" />
                  <div className="h-5 w-14 animate-pulse rounded-md bg-white/5" />
                  <div className="h-5 w-14 animate-pulse rounded-md bg-white/5" />
                </div>
                <div className="mt-auto grid grid-cols-3 gap-2 pt-2">
                  <div className="h-9 animate-pulse rounded-xl bg-white/10" />
                  <div className="h-9 animate-pulse rounded-xl bg-white/10" />
                  <div className="h-9 animate-pulse rounded-xl bg-white/10" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-[#06101a]/70 px-6 py-20 text-center">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cy">
            <FolderGit2 size={22} />
          </div>
          <h2 className="font-d text-lg font-bold text-tx">No projects yet</h2>
          <p className="mt-1 max-w-sm text-sm text-mut">
            Check back soon for new projects from our teams.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-10 grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
            {paginatedItems.map((project) => (
              <ProjectCard
                key={project.id}
                href={`/projects/${project.slug}`}
                className="!col-span-1 !flex !flex-col"
                project={{
                  title: project.title,
                  description: project.description || "",
                  tags: project.tags || [],
                  coverImage: project.coverImage,
                  liveUrl: project.liveUrl,
                  githubClientUrl: project.githubClientUrl,
                  githubServerUrl: project.githubServerUrl,
                  x: "30%",
                  y: "40%",
                }}
              />
            ))}
          </div>

          <PaginationBar
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={goToPage}
            className="mt-12"
          />
        </>
      )}
    </section>
  );
}
