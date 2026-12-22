import Image from "next/image";
import Link from "next/link";
import { cn } from "@/utils/cn";
import { stripMarkdown } from "@/utils/stripMarkdown";

export interface PublicPostCardItem {
  id: string;
  title?: string | null;
  slug?: string | null;
  content?: string | null;
  coverImage?: string | null;
  createdAt?: string | null;
  author?: {
    name?: string | null;
    image?: string | null;
    profile?: {
      username?: string | null;
    } | null;
  } | null;
}

interface PublicPostCardProps {
  post: PublicPostCardItem;
  fallbackAuthorName?: string;
  fallbackUsername?: string;
  className?: string;
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function formatPostDate(iso?: string | null): string {
  if (!iso) return "Recent";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Recent";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function PublicPostCard({
  post,
  fallbackAuthorName = "EWU Innovators",
  fallbackUsername,
  className,
}: PublicPostCardProps) {
  const postHref = post.slug ? `/blogs/${post.slug}` : "#";
  const authorName = post.author?.name ?? fallbackAuthorName;
  const authorUsername =
    post.author?.profile?.username ?? fallbackUsername ?? null;

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-[20px] border border-white/8 bg-[#06101a] transition-all duration-500 hover:-translate-y-2 hover:border-cl hover:shadow-[0_30px_60px_-36px_rgba(var(--cy-rgb),0.4)]",
        className,
      )}
    >
      <Link
        href={postHref}
        className="relative grid h-[210px] w-full place-items-center overflow-hidden bg-[radial-gradient(circle_at_30%_20%,rgba(var(--cy-rgb),0.22),transparent_60%),repeating-linear-gradient(90deg,rgba(var(--cy-rgb),0.1)_0_1px,transparent_1px_26px),#07121a]"
      >
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.title ?? "Post cover"}
            width={600}
            height={340}
            unoptimized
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
        <Link href={postHref}>
          <h4 className="font-d text-[1.2rem] leading-[1.35] font-bold tracking-[-0.02em] text-tx transition-colors group-hover:text-cy">
            {post.title ?? "Untitled Post"}
          </h4>
        </Link>
        {post.content ? (
          <Link href={postHref}>
            <p className="line-clamp-3 text-[0.9rem] leading-[1.6] text-mut">
              {stripMarkdown(post.content)}
            </p>
          </Link>
        ) : null}

        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          {authorUsername ? (
            <Link
              href={`/members/${authorUsername}`}
              className="inline-flex items-center gap-2 font-b text-[0.78rem] text-tx transition-colors duration-200 hover:text-cy"
            >
              {post.author?.image ? (
                <Image
                  src={post.author.image}
                  alt={authorName}
                  width={24}
                  height={24}
                  unoptimized
                  className="h-6 w-6 shrink-0 rounded-full border border-cl object-cover"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-cl bg-[rgba(var(--cy-rgb),0.11)] font-mo text-[0.62rem] font-semibold text-cy"
                >
                  {getInitials(authorName)}
                </span>
              )}
              <span>{authorName}</span>
            </Link>
          ) : (
            <span className="inline-flex items-center gap-2 font-b text-[0.78rem] text-tx">
              {post.author?.image ? (
                <Image
                  src={post.author.image}
                  alt={authorName}
                  width={24}
                  height={24}
                  unoptimized
                  className="h-6 w-6 shrink-0 rounded-full border border-cl object-cover"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-cl bg-[rgba(var(--cy-rgb),0.11)] font-mo text-[0.62rem] font-semibold text-cy"
                >
                  {getInitials(authorName)}
                </span>
              )}
              <span>{authorName}</span>
            </span>
          )}

          <Link
            href={postHref}
            className="whitespace-nowrap text-[0.86rem] font-semibold text-mut transition-colors duration-300 group-hover:text-cy hover:underline"
          >
            Read post
          </Link>
        </div>
      </div>
    </article>
  );
}
