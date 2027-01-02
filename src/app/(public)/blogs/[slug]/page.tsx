import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, FileText } from "lucide-react";
import { PostOwnerEditButton } from "@/app/(public)/blogs/[slug]/components/PostOwnerEditButton";
import { MarkdownRenderer } from "@/components/shared/MarkdownRenderer";
import { getPublishedPostBySlug } from "@/services/post.server";

interface PostDetailsPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PostDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found — EWU Innovators",
    };
  }

  return {
    title: `${post.title} — EWU Innovators`,
    description: post.content.slice(0, 160),
  };
}

async function PostDetailsContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const authorName = post.author?.name ?? "EWU Innovators";
  const authorUsername = post.author?.profile?.username ?? null;
  const authorDesignation = post.author?.profile?.designation ?? "Member";
  const authorImage = post.author?.image ?? null;

  return (
    <div className="min-h-screen bg-[radial-gradient(rgba(var(--cy-rgb),0.12)_1px,transparent_1px)] bg-size-[24px_24px]">
      <article className="mx-auto max-w-6xl px-[var(--pad)] pt-28 pb-20">
      <Link
        href="/blogs"
        className="mb-8 inline-flex items-center gap-2 font-mo text-xs text-mut transition-colors hover:text-cy"
      >
        <ArrowLeft size={14} />
        <span>Back to Blogs</span>
      </Link>

      <header className="space-y-5">
        <h1 className="font-d text-3xl font-extrabold leading-tight tracking-tight text-tx sm:text-4xl">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-white/10 py-4">
          <div className="flex w-full min-w-0 items-center justify-between gap-3 sm:w-auto sm:justify-start">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/10 bg-[#06101a]">
              {authorImage ? (
                <Image
                  src={authorImage}
                  alt={authorName}
                  fill
                  unoptimized
                  sizes="40px"
                  className="object-cover"
                />
              ) : (
                <div className="grid h-full w-full place-items-center text-xs font-semibold text-cy">
                  {authorName.slice(0, 2).toUpperCase()}
                </div>
              )}
            </div>
            <div>
              {authorUsername ? (
                <Link
                  href={`/members/${authorUsername}`}
                  className="block font-d text-sm font-bold text-tx transition-colors hover:text-cy"
                >
                  {authorName}
                </Link>
              ) : (
                <p className="font-d text-sm font-bold text-tx">{authorName}</p>
              )}
              <p className="text-xs text-mut">{authorDesignation}</p>
            </div>

            <div className="ml-auto sm:hidden">
              <PostOwnerEditButton
                post={{
                  ...post,
                  reasonForRejection: null,
                  author: post.author
                    ? {
                        id: post.authorId,
                        name: post.author.name,
                        image: post.author.image,
                      }
                    : undefined,
                }}
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-1.5 font-mo text-xs text-mut">
              <Calendar size={13} className="text-cy" />
              <span>
                {new Date(post.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
            <div className="hidden sm:block">
              <PostOwnerEditButton
                post={{
                  ...post,
                  reasonForRejection: null,
                  author: post.author
                    ? {
                        id: post.authorId,
                        name: post.author.name,
                        image: post.author.image,
                      }
                    : undefined,
                }}
              />
            </div>
          </div>
        </div>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* Content (Left on desktop, bottom on mobile) */}
        <div className="order-2 lg:order-1 lg:col-span-7">
          <MarkdownRenderer content={post.content} />
        </div>

        {/* Cover Image (Right on desktop, top on mobile) */}
        <div className="order-1 lg:order-2 lg:col-span-5 lg:top-28">
          <div className="relative w-full overflow-hidden border border-white/10 bg-[#06101a]">
            {post.coverImage ? (
              <Image
                src={post.coverImage}
                alt={post.title}
                width={0}
                height={0}
                unoptimized
                priority
                sizes="(max-width: 1024px) 100vw, 420px"
                className="h-auto w-full"
              />
            ) : (
              <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_30%,rgba(var(--cy-rgb),0.2),transparent_65%)] text-mut">
                <FileText size={36} />
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
    </div>
  );
}

export default function PostDetailsPage({ params }: PostDetailsPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-[var(--pad)] pt-28 pb-20">
          <div className="h-5 w-28 animate-pulse rounded bg-white/10" />
          <div className="mt-6 h-10 w-3/4 animate-pulse rounded bg-white/10" />
          <div className="mt-5 h-16 w-full animate-pulse rounded-xl bg-white/5" />
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="order-2 space-y-3 lg:order-1 lg:col-span-7">
              <div className="h-4 w-full animate-pulse rounded bg-white/10" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-white/10" />
              <div className="h-4 w-4/5 animate-pulse rounded bg-white/10" />
            </div>
            <div className="order-1 aspect-[4/3] w-full animate-pulse rounded-3xl bg-white/5 lg:order-2 lg:col-span-5" />
          </div>
        </div>
      }
    >
      <PostDetailsContent params={params} />
    </Suspense>
  );
}
