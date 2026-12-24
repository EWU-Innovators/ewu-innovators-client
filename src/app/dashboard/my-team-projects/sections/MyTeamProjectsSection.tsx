"use client";

import { useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  ExternalLink,
  Eye,
  FolderGit2,
  GitBranch,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { TeamProjectFormModal } from "@/app/dashboard/my-team-projects/sections/components/TeamProjectFormModal";
import { PaginationBar } from "@/components/shared/PaginationBar";
import { TeamProjectPreviewModal } from "@/components/shared/TeamProjectPreviewModal";
import { stripMarkdown } from "@/utils/stripMarkdown";
import { useCurrentUser } from "@/hooks/queries/useAuth";
import {
  useDeleteTeamProject,
  useMyTeamProjects,
} from "@/hooks/queries/useTeamProjects";
import type {
  TeamProjectItem,
  TeamProjectStatus,
} from "@/types/team-project.types";
import { cn } from "@/utils/cn";

const ITEMS_PER_PAGE = 6;

export function MyTeamProjectsSection() {
  const { data: currentUser, isLoading: isUserLoading } = useCurrentUser();
  const { data: projects = [], isLoading: isProjectsLoading } =
    useMyTeamProjects(currentUser?.id);
  const deleteMutation = useDeleteTeamProject();

  const isLoading = isUserLoading || isProjectsLoading;

  const [activeTab, setActiveTab] = useState<TeamProjectStatus>("PUBLISHED");
  const [currentPage, setCurrentPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<TeamProjectItem | null>(null);
  const [previewItem, setPreviewItem] = useState<TeamProjectItem | null>(null);
  const [rejectionItem, setRejectionItem] = useState<TeamProjectItem | null>(
    null,
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filteredItems = projects.filter((item) => item.status === activeTab);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredItems.length / ITEMS_PER_PAGE),
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedItems = filteredItems.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE,
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {(["PUBLISHED", "PENDING", "REJECTED"] as const).map((tab) => {
            const count = projects.filter((item) => item.status === tab).length;
            const showCount = tab !== "PUBLISHED" && count > 0;

            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveTab(tab);
                  setCurrentPage(1);
                }}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mo text-xs transition-colors",
                  activeTab === tab
                    ? "border-cy/50 bg-cy/10 text-cy"
                    : "border-white/10 bg-white/5 text-mut hover:text-tx",
                )}
              >
                <span>{tab.charAt(0) + tab.slice(1).toLowerCase()}</span>
                {showCount ? (
                  <span className="rounded-full bg-cy/20 px-1.5 py-0.5 text-[10px] font-semibold text-cy">
                    {count}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingItem(null);
            setModalOpen(true);
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-cy px-4 py-2.5 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90"
        >
          <Plus size={15} />
          <span>New Team Project</span>
        </button>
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
                <div className="mt-3 flex gap-1.5">
                  <div className="h-5 w-14 animate-pulse rounded-md bg-white/5" />
                  <div className="h-5 w-14 animate-pulse rounded-md bg-white/5" />
                </div>
                <div className="mt-5 flex items-center justify-between pt-2">
                  <div className="h-8 w-8 animate-pulse rounded-lg bg-white/10" />
                  <div className="flex gap-1.5">
                    <div className="h-8 w-8 animate-pulse rounded-lg bg-white/10" />
                    <div className="h-8 w-8 animate-pulse rounded-lg bg-white/10" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-[#06101a]/70 px-6 py-16 text-center">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cy">
            <FolderGit2 size={22} />
          </div>
          <h3 className="font-d text-lg font-bold text-tx">
            No {activeTab.toLowerCase()} team projects
          </h3>
          <p className="mt-1 max-w-sm text-sm text-mut">
            Submit a team project to showcase it on the platform.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {paginatedItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] transition-all duration-300 hover:border-cy/40"
            >
              <div className="relative h-44 w-full overflow-hidden border-b border-white/10 bg-[#040a12]">
                {item.coverImage ? (
                  <Image
                    src={item.coverImage}
                    alt={item.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center text-mut">
                    <FolderGit2 size={28} />
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-1 font-d text-base font-bold text-tx">
                  {item.title}
                </h3>
                {item.description ? (
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-mut">
                    {stripMarkdown(item.description)}
                  </p>
                ) : null}

                {item.tags?.length ? (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-cy/25 bg-cy/10 px-2 py-0.5 font-mo text-[10px] text-cy"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}

                <div className="mt-auto flex items-center justify-between gap-2 pt-5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPreviewItem(item)}
                      aria-label={`Preview ${item.title}`}
                      className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-cy/60 hover:text-cy"
                    >
                      <Eye size={13} />
                    </button>
                    {item.status === "PUBLISHED" && item.liveUrl ? (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Live demo for ${item.title}`}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/10 px-2 font-mo text-[10px] text-mut transition-colors hover:border-cy/60 hover:text-cy"
                      >
                        <ExternalLink size={12} />
                        <span>Live</span>
                      </a>
                    ) : null}
                    {item.status === "PUBLISHED" && item.githubClientUrl ? (
                      <a
                        href={item.githubClientUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Client repo for ${item.title}`}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/10 px-2 font-mo text-[10px] text-mut transition-colors hover:border-cy/60 hover:text-cy"
                      >
                        <GitBranch size={12} />
                        <span>Client</span>
                      </a>
                    ) : null}
                    {item.status === "PUBLISHED" && item.githubServerUrl ? (
                      <a
                        href={item.githubServerUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Server repo for ${item.title}`}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/10 px-2 font-mo text-[10px] text-mut transition-colors hover:border-cy/60 hover:text-cy"
                      >
                        <GitBranch size={12} />
                        <span>Server</span>
                      </a>
                    ) : null}
                    {item.status === "REJECTED" && item.reasonForRejection ? (
                      <button
                        type="button"
                        onClick={() => setRejectionItem(item)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-500/35 bg-red-500/10 px-2.5 py-1 font-mo text-[11px] text-red-400 hover:bg-red-500/20"
                      >
                        <AlertCircle size={12} />
                        <span>Reason</span>
                      </button>
                    ) : null}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingItem(item);
                        setModalOpen(true);
                      }}
                      aria-label={`Edit ${item.title}`}
                      className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-cy/60 hover:text-cy"
                    >
                      <Pencil size={13} />
                    </button>

                    {confirmDeleteId === item.id ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            deleteMutation.mutate(item.id);
                            setConfirmDeleteId(null);
                          }}
                          disabled={deleteMutation.isPending}
                          className="cursor-pointer rounded-lg bg-red-500/90 px-2.5 py-1 font-mo text-[11px] font-medium text-white hover:bg-red-500"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="cursor-pointer rounded-lg border border-white/10 px-2 py-1 font-mo text-[11px] text-mut hover:text-tx"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(item.id)}
                        aria-label={`Delete ${item.title}`}
                        className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-red-500/60 hover:text-red-400"
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {!isLoading && filteredItems.length > 0 ? (
        <PaginationBar
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      ) : null}

      {modalOpen ? (
        <TeamProjectFormModal
          key={editingItem?.id ?? "new"}
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          project={editingItem}
        />
      ) : null}

      <TeamProjectPreviewModal
        project={previewItem}
        onClose={() => setPreviewItem(null)}
      />

      {rejectionItem ? (
        <div
          data-lenis-prevent
          onClick={() => setRejectionItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-white/15 bg-[#06101a] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-d text-base font-bold text-red-400">
                Rejection Reason
              </h3>
              <button
                type="button"
                onClick={() => setRejectionItem(null)}
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-white/10 text-mut hover:text-tx"
              >
                <X size={14} />
              </button>
            </div>
            <p className="mt-4 text-sm text-tx">
              {rejectionItem.reasonForRejection}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
