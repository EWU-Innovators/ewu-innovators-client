"use client";

import { useState } from "react";
import { TeamProjectPreviewModal } from "@/components/shared/TeamProjectPreviewModal";
import type { TeamProjectItem } from "@/types/team-project.types";
import { stripMarkdown } from "@/utils/stripMarkdown";
import Image from "next/image";
import Link from "next/link";
import {
  Code2,
  ExternalLink,
  FileText,
  FolderGit2,
  Server,
} from "lucide-react";
import type {
  ProfileAchievementItem,
  ProfilePostItem,
  ProfileProjectItem,
} from "@/types/profile.types";
import { cn } from "@/utils/cn";

type ProfileTabId = "projects" | "posts" | "achievements";

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function formatPostDate(iso?: string): string {
  if (!iso) return "Recent";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Recent";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

interface ProfileTabsSectionProps {
  projects: ProfileProjectItem[];
  posts: ProfilePostItem[];
  achievements: ProfileAchievementItem[];
  authorName: string;
  username: string;
}

function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof FolderGit2;
  title: string;
  description: string;
}) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#06101a]/70 px-6 py-14 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-2xl border border-cl bg-[rgba(var(--cy-rgb),0.1)] text-cy">
        <Icon size={26} strokeWidth={1.7} aria-hidden="true" />
      </div>
      <h3 className="mt-4 font-d text-xl font-bold text-tx">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm text-mut">{description}</p>
    </div>
  );
}

export function ProfileTab({
  projects,
  posts,
  authorName,
  username,
}: ProfileTabsSectionProps) {
  const [activeTab, setActiveTab] = useState<ProfileTabId>("projects");
  const [selectedProject, setSelectedProject] =
    useState<TeamProjectItem | null>(null);

  const tabs: Array<{ id: ProfileTabId; label: string; count: number }> = [
    { id: "projects", label: "Projects", count: projects.length },
    { id: "posts", label: "Posts", count: posts.length },
  ];

  return (
    <div className="px-[var(--pad)]">
      <div className="mx-auto max-w-5xl">
        {/* Facebook-style Horizontal Tab Bar */}
        <div
          role="tablist"
          aria-label="Profile sections"
          className="mb-8 flex items-center gap-1 overflow-x-auto border-b border-white/10 sm:gap-2"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative inline-flex shrink-0 items-center gap-1.5 px-3 py-3.5 font-d text-sm font-semibold transition-colors duration-200 cursor-pointer sm:gap-2 sm:px-4",
                  isActive ? "text-cy" : "text-mut hover:text-tx",
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 font-mo text-[0.7rem]",
                    isActive
                      ? "bg-[rgba(var(--cy-rgb),0.16)] text-cy"
                      : "bg-white/5 text-mut",
                  )}
                >
                  {tab.count}
                </span>
                {isActive ? (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-cy shadow-[0_0_12px_rgba(var(--cy-rgb),0.8)]" />
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Projects Tab (matches homepage ProjectCard style) */}
        {activeTab === "projects" ? (
          projects.length === 0 ? (
            <EmptyState
              icon={FolderGit2}
              title="No Projects Yet"
              description={`${authorName} hasn't published any projects yet.`}
            />
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.id}
                  onClick={() =>
                    setSelectedProject({
                      id: project.id,
                      title:
                        project.title ?? project.name ?? "Untitled Project",
                      slug: project.id,
                      description: project.description,
                      coverImage: project.coverImage,
                      liveUrl: project.liveUrl,
                      githubClientUrl: project.githubClientUrl,
                      githubServerUrl: project.githubServerUrl,
                      tags: project.tags ?? [],
                      participantIds: [],
                      status: "PUBLISHED",
                      createdById: "",
                      createdAt: "",
                      updatedAt: "",
                    })
                  }
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[#06101a] transition-all duration-500 hover:-translate-y-1 hover:border-cl hover:shadow-[0_28px_60px_-34px_rgba(var(--cy-rgb),0.42)]"
                >
                  <div className="relative h-44 w-full overflow-hidden bg-[#040c14]">
                    {project.coverImage ? (
                      <Image
                        src={project.coverImage}
                        alt={project.title ?? project.name ?? "Project cover"}
                        width={600}
                        height={352}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(var(--cy-rgb),0.3),transparent_55%),repeating-linear-gradient(90deg,rgba(var(--cy-rgb),0.12)_0_1px,transparent_1px_30px),repeating-linear-gradient(0deg,rgba(var(--cy-rgb),0.07)_0_1px,transparent_1px_30px)]"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-d text-xl font-bold tracking-tight text-tx">
                      {project.title ?? project.name ?? "Untitled Project"}
                    </h3>
                    {project.description ? (
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#9cb3cb]">
                        {stripMarkdown(project.description)}
                      </p>
                    ) : null}
                    {project.tags && project.tags.length > 0 ? (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-cl px-2 py-0.5 font-mo text-[0.68rem] text-cy"
                          >
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 3 ? (
                          <span className="rounded-full border border-cy/35 bg-cy/10 px-2 py-0.5 font-mo text-[0.68rem] font-semibold text-cy">
                            +{project.tags.length - 3}
                          </span>
                        ) : null}
                      </div>
                    ) : null}
                    {project.liveUrl ||
                    project.githubClientUrl ||
                    project.githubServerUrl ? (
                      <div className="mt-auto flex flex-wrap gap-2 pt-5">
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-cy px-3.5 py-1.5 font-mo text-xs font-semibold text-white transition-opacity duration-200 hover:opacity-90"
                          >
                            <span>Live</span>
                            <ExternalLink size={12} aria-hidden="true" />
                          </a>
                        ) : null}
                        {project.githubClientUrl ? (
                          <a
                            href={project.githubClientUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mo text-xs font-medium text-tx transition-colors duration-200 hover:border-cy hover:text-cy"
                          >
                            <Code2 size={12} aria-hidden="true" />
                            <span>Client</span>
                          </a>
                        ) : null}
                        {project.githubServerUrl ? (
                          <a
                            href={project.githubServerUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mo text-xs font-medium text-tx transition-colors duration-200 hover:border-cy hover:text-cy"
                          >
                            <Server size={12} aria-hidden="true" />
                            <span>Server</span>
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          )
        ) : null}

        {/* Posts Tab (matches homepage PostCard style) */}
        {activeTab === "posts" ? (
          posts.length === 0 ? (
            <EmptyState
              icon={FileText}
              title="No Posts Yet"
              description={`${authorName} hasn't written any posts or write-ups yet.`}
            />
          ) : (
            <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="group flex flex-col overflow-hidden rounded-[20px] border border-white/8 bg-[#06101a] transition-all duration-500 hover:-translate-y-2 hover:border-cl hover:shadow-[0_30px_60px_-36px_rgba(var(--cy-rgb),0.4)]"
                >
                  <Link
                    href={post.slug ? `/blogs/${post.slug}` : "#"}
                    className="relative grid h-[170px] w-full place-items-center overflow-hidden bg-[radial-gradient(circle_at_30%_20%,rgba(var(--cy-rgb),0.22),transparent_60%),repeating-linear-gradient(90deg,rgba(var(--cy-rgb),0.1)_0_1px,transparent_1px_26px),#07121a]"
                  >
                    {post.coverImage ? (
                      <Image
                        src={post.coverImage}
                        alt={post.title ?? "Post cover"}
                        width={600}
                        height={340}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <b className="font-d text-[3.6rem] leading-none font-extrabold text-transparent [-webkit-text-stroke:1px_var(--cl)] transition-transform duration-700 group-hover:scale-112 group-hover:-rotate-4">
                        &lt;/&gt;
                      </b>
                    )}
                  </Link>
                  <div className="flex flex-1 flex-col gap-3 p-[22px]">
                    <div className="font-mo text-[0.72rem] text-mut">
                      <span>{formatPostDate(post.createdAt)}</span>
                    </div>
                    <Link href={post.slug ? `/blogs/${post.slug}` : "#"}>
                      <h4 className="font-d text-[1.05rem] leading-[1.35] font-bold tracking-[-0.02em] text-tx transition-colors group-hover:text-cy">
                        {post.title ?? "Untitled Post"}
                      </h4>
                    </Link>
                    {post.content ? (
                      <p className="line-clamp-3 text-[0.9rem] leading-[1.6] text-mut">
                        {stripMarkdown(post.content)}
                      </p>
                    ) : null}
                    <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                      <Link
                        href={`/members/${post.author?.profile?.username ?? username}`}
                        className="inline-flex items-center gap-2 font-b text-[0.78rem] text-tx transition-colors duration-200 hover:text-cy"
                      >
                        {post?.author?.image ? (
                          <Image
                            src={post?.author?.image}
                            alt={post.author.name ?? authorName}
                            width={24}
                            height={24}
                            className="h-6 w-6 shrink-0 rounded-full border border-cl object-cover"
                          />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-cl bg-[rgba(var(--cy-rgb),0.11)] font-mo text-[0.62rem] font-semibold text-cy"
                          >
                            {getInitials(post.author?.name ?? authorName)}
                          </span>
                        )}
                        <span>{post?.author?.name ?? authorName}</span>
                      </Link>
                      <Link
                        href={post.slug ? `/blogs/${post.slug}` : "#"}
                        className="whitespace-nowrap text-[0.86rem] font-semibold text-mut transition-colors duration-300 group-hover:text-cy hover:underline"
                      >
                        Read post
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )
        ) : null}
      </div>

      <TeamProjectPreviewModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
