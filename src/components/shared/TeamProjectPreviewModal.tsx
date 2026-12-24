"use client";

import Image from "next/image";
import { ExternalLink, FolderGit2, GitBranch, X } from "lucide-react";
import { MarkdownRenderer } from "@/components/shared/MarkdownRenderer";
import type { TeamProjectItem } from "@/types/team-project.types";

interface TeamProjectPreviewModalProps {
  project: TeamProjectItem | null;
  onClose: () => void;
}

export function TeamProjectPreviewModal({
  project,
  onClose,
}: TeamProjectPreviewModalProps) {
  if (!project) return null;

  return (
    <div
      data-lenis-prevent
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/15 bg-[#06101a] shadow-2xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="relative w-full overflow-hidden border-b border-white/10 bg-[#040a12]">
          {project.coverImage ? (
            <Image
              src={project.coverImage}
              alt={project.title}
              width={1200}
              height={800}
              unoptimized
              sizes="(max-width: 768px) 100vw, 600px"
              className="h-auto w-full object-contain"
            />
          ) : (
            <div className="grid h-56 w-full place-items-center bg-[radial-gradient(circle_at_30%_30%,rgba(var(--cy-rgb),0.2),transparent_65%)] text-mut">
              <FolderGit2 size={36} />
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="absolute top-3 right-3 grid h-8 w-8 cursor-pointer place-items-center rounded-xl border border-white/15 bg-black/60 text-tx backdrop-blur-md transition-colors hover:text-cy"
          >
            <X size={15} />
          </button>
        </div>

        <div className="space-y-4 p-6">
          <h2 className="font-d text-xl font-bold text-tx">{project.title}</h2>

          {project.description ? (
            <MarkdownRenderer content={project.description} />
          ) : (
            <p className="text-sm italic text-mut/70">
              No description provided.
            </p>
          )}

          {project.tags?.length ? (
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-cy/25 bg-cy/10 px-2.5 py-0.5 font-mo text-[11px] text-cy"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-2 pt-2">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 font-mo text-xs text-tx transition-colors hover:border-cy/60 hover:text-cy"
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
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 font-mo text-xs text-tx transition-colors hover:border-cy/60 hover:text-cy"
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
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 font-mo text-xs text-tx transition-colors hover:border-cy/60 hover:text-cy"
              >
                <GitBranch size={13} />
                <span>Server</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
