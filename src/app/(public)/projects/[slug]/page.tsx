import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, FolderGit2, GitBranch } from "lucide-react";
import { MarkdownRenderer } from "@/components/shared/MarkdownRenderer";
import { getPublishedTeamProjectBySlug } from "@/services/team-project.server";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

async function ProjectDetailContent({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = await getPublishedTeamProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="min-h-screen bg-[radial-gradient(rgba(var(--cy-rgb),0.12)_1px,transparent_1px)] bg-size-[24px_24px] px-[var(--pad)] pt-28 pb-20">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mo text-xs text-mut transition-colors hover:text-cy"
        >
          <ArrowLeft size={14} />
          <span>Back to Projects</span>
        </Link>

        <header className="mt-8 space-y-5">
          <h1 className="font-d text-3xl font-extrabold leading-tight tracking-tight text-tx sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>

          {project.tags?.length ? (
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-cy/25 bg-cy/10 px-3 py-1 font-mo text-xs text-cy"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          {project.liveUrl ||
          project.githubClientUrl ||
          project.githubServerUrl ? (
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-cy px-4 py-2 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90"
                >
                  <ExternalLink size={14} />
                  <span>Live Demo</span>
                </a>
              ) : null}
              {project.githubClientUrl ? (
                <a
                  href={project.githubClientUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/50 bg-[#11253a] px-4 py-2 font-mo text-xs font-medium text-sky-200 transition-colors hover:bg-[#16314d]"
                >
                  <GitBranch size={14} />
                  <span>Client Repo</span>
                </a>
              ) : null}
              {project.githubServerUrl ? (
                <a
                  href={project.githubServerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/50 bg-[#11253a] px-4 py-2 font-mo text-xs font-medium text-sky-200 transition-colors hover:bg-[#16314d]"
                >
                  <GitBranch size={14} />
                  <span>Server Repo</span>
                </a>
              ) : null}
            </div>
          ) : null}
        </header>

        <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-[#06101a]">
          {project.coverImage ? (
            <Image
              src={project.coverImage}
              alt={project.title}
              width={1200}
              height={800}
              unoptimized
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="h-auto w-full object-contain"
            />
          ) : (
            <div className="grid h-64 w-full place-items-center bg-[radial-gradient(circle_at_30%_30%,rgba(var(--cy-rgb),0.2),transparent_65%)] text-mut">
              <FolderGit2 size={44} />
            </div>
          )}
        </div>

        <div className="mt-10 rounded-3xl border border-white/8 bg-[#06101a]/60 p-6 sm:p-10">
          {project.description ? (
            <MarkdownRenderer content={project.description} />
          ) : (
            <p className="text-sm italic text-mut">No description provided.</p>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectDetailSkeleton() {
  return (
    <div className="min-h-screen bg-[radial-gradient(rgba(var(--cy-rgb),0.12)_1px,transparent_1px)] bg-size-[24px_24px] px-[var(--pad)] pt-28 pb-20">
      <div className="mx-auto max-w-4xl animate-pulse">
        <div className="h-4 w-32 rounded bg-white/10" />
        <div className="mt-8 space-y-5">
          <div className="h-10 w-3/4 rounded-xl bg-white/10 sm:h-12" />
          <div className="flex flex-wrap gap-2">
            <div className="h-6 w-16 rounded-lg bg-white/10" />
            <div className="h-6 w-20 rounded-lg bg-white/10" />
            <div className="h-6 w-14 rounded-lg bg-white/10" />
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <div className="h-9 w-28 rounded-xl bg-white/10" />
            <div className="h-9 w-28 rounded-xl bg-white/10" />
            <div className="h-9 w-28 rounded-xl bg-white/10" />
          </div>
        </div>
        <div className="mt-8 aspect-[16/9] w-full rounded-3xl border border-white/10 bg-white/5" />
        <div className="mt-10 space-y-3 rounded-3xl border border-white/8 bg-[#06101a]/60 p-6 sm:p-10">
          <div className="h-4 w-full rounded bg-white/10" />
          <div className="h-4 w-5/6 rounded bg-white/10" />
          <div className="h-4 w-3/4 rounded bg-white/5" />
        </div>
      </div>
    </div>
  );
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  return (
    <Suspense fallback={<ProjectDetailSkeleton />}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}
