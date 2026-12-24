"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Code2,
  ExternalLink,
  FolderGit2,
  Pencil,
  Plus,
  Star,
  Trash2,
} from "lucide-react";
import { ProjectFormModal } from "@/app/dashboard/my-projects/sections/components/ProjectFormModal";
import {
  useDeleteProject,
  useMyProjects,
  useToggleProjectFeature,
} from "@/hooks/queries/useMemberProjects";
import type { MemberProject } from "@/types/project.types";
import { stripMarkdown } from "@/utils/stripMarkdown";
import { cn } from "@/utils/cn";

export function MyProjectsSection() {
  const { data: projects = [], isLoading } = useMyProjects();
  const toggleFeatureMutation = useToggleProjectFeature();
  const deleteMutation = useDeleteProject();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<MemberProject | null>(
    null,
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const openCreateModal = () => {
    setEditingProject(null);
    setModalOpen(true);
  };

  const openEditModal = (project: MemberProject) => {
    setEditingProject(project);
    setModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mo text-xs text-mut">
          {isLoading
            ? "Loading projects..."
            : `${projects.length} ${projects.length === 1 ? "project" : "projects"}`}
        </p>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 rounded-xl bg-cy px-4 py-2.5 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90 cursor-pointer"
        >
          <Plus size={15} />
          <span>Add Project</span>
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
                <div className="mt-3.5 flex gap-1.5">
                  <div className="h-5 w-14 animate-pulse rounded-full bg-white/10" />
                  <div className="h-5 w-16 animate-pulse rounded-full bg-white/10" />
                  <div className="h-5 w-12 animate-pulse rounded-full bg-white/10" />
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <div className="flex gap-2">
                    <div className="h-6 w-14 animate-pulse rounded-lg bg-white/10" />
                    <div className="h-6 w-16 animate-pulse rounded-lg bg-white/10" />
                  </div>
                  <div className="flex gap-1.5">
                    <div className="h-8 w-8 animate-pulse rounded-lg bg-white/10" />
                    <div className="h-8 w-8 animate-pulse rounded-lg bg-white/10" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-[#06101a]/70 px-6 py-16 text-center">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cy">
            <FolderGit2 size={22} />
          </div>
          <h3 className="font-d text-lg font-bold text-tx">No projects yet</h3>
          <p className="mt-1 max-w-sm text-sm text-mut">
            Add your projects so members and visitors can explore your work on
            your profile.
          </p>
          <button
            type="button"
            onClick={openCreateModal}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-cy px-4 py-2.5 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90 cursor-pointer"
          >
            <Plus size={15} />
            <span>Add Your First Project</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] transition-all duration-300 hover:border-cy/40 hover:shadow-[0_12px_36px_-12px_rgba(var(--cy-rgb),0.18)]"
            >
              <div className="relative h-44 w-full overflow-hidden border-b border-white/10 bg-[#040a12]">
                {project.coverImage ? (
                  <>
                    <Image
                      src={project.coverImage}
                      alt={project.title}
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

                <button
                  type="button"
                  onClick={() => toggleFeatureMutation.mutate(project.id)}
                  disabled={toggleFeatureMutation.isPending}
                  title={
                    project.isFeatured
                      ? "Remove from featured"
                      : "Mark as featured"
                  }
                  className={cn(
                    "absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mo text-[11px] backdrop-blur-md transition-colors cursor-pointer",
                    project.isFeatured
                      ? "border-cy/50 bg-[#040a12]/80 text-cy"
                      : "border-white/15 bg-[#040a12]/70 text-mut hover:text-tx",
                  )}
                >
                  <Star
                    size={12}
                    className={project.isFeatured ? "fill-cy" : undefined}
                  />
                  <span>{project.isFeatured ? "Featured" : "Feature"}</span>
                </button>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-d text-lg font-bold text-tx">
                  {project.title}
                </h3>
                {project.description ? (
                  <p className="mt-1.5 line-clamp-2 text-sm text-[#9cb3cb]">
                    {stripMarkdown(project.description)}
                  </p>
                ) : null}

                {project.tags.length > 0 ? (
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-cy/25 bg-cy/10 px-2.5 py-0.5 font-mo text-[11px] text-cy"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mo text-[11px] text-tx transition-colors hover:border-cy hover:text-cy"
                      >
                        <ExternalLink size={12} />
                        <span>Live</span>
                      </a>
                    ) : null}
                    {project.githubClientUrl ? (
                      <a
                        href={project.githubClientUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mo text-[11px] text-tx transition-colors hover:border-cy hover:text-cy"
                      >
                        <Code2 size={12} />
                        <span>Client</span>
                      </a>
                    ) : null}
                    {project.githubServerUrl ? (
                      <a
                        href={project.githubServerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mo text-[11px] text-tx transition-colors hover:border-cy hover:text-cy"
                      >
                        <Code2 size={12} />
                        <span>Server</span>
                      </a>
                    ) : null}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditModal(project)}
                      aria-label={`Edit ${project.title}`}
                      className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-cy hover:text-cy cursor-pointer"
                    >
                      <Pencil size={13} />
                    </button>

                    {confirmDeleteId === project.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            deleteMutation.mutate(project.id);
                            setConfirmDeleteId(null);
                          }}
                          disabled={deleteMutation.isPending}
                          className="rounded-lg bg-red-500/90 px-2.5 py-1 font-mo text-[11px] font-medium text-white hover:bg-red-500 cursor-pointer"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-lg border border-white/10 px-2 py-1 font-mo text-[11px] text-mut hover:text-tx cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(project.id)}
                        aria-label={`Delete ${project.title}`}
                        className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-red-500/60 hover:text-red-400 cursor-pointer"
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

      <ProjectFormModal
        open={modalOpen}
        project={editingProject}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
