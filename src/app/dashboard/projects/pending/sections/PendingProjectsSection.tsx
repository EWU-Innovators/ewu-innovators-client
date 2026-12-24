"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Clock, Eye, FolderGit2, X } from "lucide-react";
import { RejectProjectModal } from "@/app/dashboard/projects/pending/sections/components/RejectProjectModal";
import { PaginationBar } from "@/components/shared/PaginationBar";
import { TeamProjectPreviewModal } from "@/components/shared/TeamProjectPreviewModal";
import {
  useAllTeamProjects,
  useApproveTeamProject,
} from "@/hooks/queries/useTeamProjects";
import type { TeamProjectItem } from "@/types/team-project.types";
import { stripMarkdown } from "@/utils/stripMarkdown";

const ITEMS_PER_PAGE = 6;

export function PendingProjectsSection() {
  const { data: allProjects = [], isLoading } = useAllTeamProjects();
  const approveMutation = useApproveTeamProject();
  const [rejectingItem, setRejectingItem] = useState<TeamProjectItem | null>(
    null,
  );
  const [previewItem, setPreviewItem] = useState<TeamProjectItem | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const pendingProjects = allProjects.filter(
    (item) => item.status === "PENDING",
  );

  const totalPages = Math.max(
    1,
    Math.ceil(pendingProjects.length / ITEMS_PER_PAGE),
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedItems = pendingProjects.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE,
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="font-mo text-xs text-mut">
          {isLoading
            ? "Loading pending projects..."
            : `${pendingProjects.length} pending ${pendingProjects.length === 1 ? "project" : "projects"}`}
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16]"
            >
              <div className="h-44 w-full animate-pulse border-b border-white/10 bg-white/5" />
              <div className="flex flex-1 flex-col p-5">
                <div className="h-5 w-2/3 animate-pulse rounded bg-white/10" />
                <div className="mt-2 h-3.5 w-full animate-pulse rounded bg-white/5" />
                <div className="mt-1.5 h-3.5 w-4/5 animate-pulse rounded bg-white/5" />
                <div className="mt-5 grid grid-cols-3 gap-2 pt-4">
                  <div className="h-8 animate-pulse rounded-xl bg-white/10" />
                  <div className="h-8 animate-pulse rounded-xl bg-white/10" />
                  <div className="h-8 animate-pulse rounded-xl bg-white/10" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : pendingProjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-[#06101a]/70 px-6 py-16 text-center">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cy">
            <Clock size={22} />
          </div>
          <h3 className="font-d text-lg font-bold text-tx">
            No pending approvals
          </h3>
          <p className="mt-1 max-w-sm text-sm text-mut">
            All submitted team projects have been reviewed.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {paginatedItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] transition-all duration-300 hover:border-cy/40 hover:shadow-[0_12px_36px_-12px_rgba(var(--cy-rgb),0.18)]"
            >
              <div className="relative h-44 w-full overflow-hidden border-b border-white/10 bg-[#040a12]">
                {item.coverImage ? (
                  <>
                    <Image
                      src={item.coverImage}
                      alt={item.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050d16]/80 via-transparent to-transparent"
                    />
                  </>
                ) : (
                  <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_30%,rgba(var(--cy-rgb),0.2),transparent_65%)] text-mut">
                    <FolderGit2 size={28} />
                  </div>
                )}
                <span className="absolute top-3 right-3 rounded-full border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 font-mo text-[10px] font-semibold text-amber-300 backdrop-blur-md">
                  PENDING
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-2 font-d text-lg font-bold text-tx">
                  {item.title}
                </h3>
                {item.description ? (
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-mut">
                    {stripMarkdown(item.description)}
                  </p>
                ) : null}

                {item.tags?.length ? (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-cy/25 bg-cy/10 px-2 py-0.5 font-mo text-[10px] text-cy"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}

                <div className="mt-auto grid grid-cols-3 gap-2 pt-5">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 font-mo text-xs text-tx transition-colors hover:border-cy/50 hover:text-cy"
                  >
                    <Eye size={13} />
                    <span>Preview</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => approveMutation.mutate(item.id)}
                    disabled={approveMutation.isPending}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1.5 font-mo text-xs font-medium text-emerald-400 transition-colors hover:bg-emerald-500/20 disabled:opacity-50"
                  >
                    <Check size={13} />
                    <span>Approve</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRejectingItem(item)}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-red-500/35 bg-red-500/10 px-2.5 py-1.5 font-mo text-xs font-medium text-red-400 transition-colors hover:bg-red-500/20"
                  >
                    <X size={13} />
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {!isLoading && pendingProjects.length > 0 ? (
        <PaginationBar
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      ) : null}

      <RejectProjectModal
        key={rejectingItem?.id ?? "none"}
        project={rejectingItem}
        onClose={() => setRejectingItem(null)}
      />

      <TeamProjectPreviewModal
        project={previewItem}
        onClose={() => setPreviewItem(null)}
      />
    </div>
  );
}
