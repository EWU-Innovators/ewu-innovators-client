import Image from "next/image";
import Link from "next/link";
import type { PostItem } from "@/types/post.types";
import { stripMarkdown } from "@/utils/stripMarkdown";

interface PostCardProps {
  post: PostItem;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function PostCard({ post }: PostCardProps) {
  const authorName = post.author?.name ?? "EWU Innovators";
  const authorUsername = post.author?.profile?.username ?? null;
  const formattedDate = new Date(post.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="pcd">
      <Link
        href={`/blogs/${post.slug}`}
        className="cov relative block overflow-hidden"
      >
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        ) : (
          <b>&lt;/&gt;</b>
        )}
      </Link>
      <div className="pbd">
        <div className="mt">
          <span>{formattedDate}</span>
        </div>
        <Link href={`/blogs/${post.slug}`}>
          <h4 className="transition-colors hover:text-cy">{post.title}</h4>
        </Link>
        <p className="line-clamp-3">{stripMarkdown(post.content)}</p>
        <div className="pft">
          {authorUsername ? (
            <Link
              href={`/members/${authorUsername}`}
              className="pau transition-colors hover:text-cy"
            >
              {post.author?.image ? (
                <Image
                  src={post.author.image}
                  alt={authorName}
                  width={24}
                  height={24}
                  unoptimized
                  className="h-6 w-6 shrink-0 rounded-full object-cover"
                />
              ) : (
                <span className="pau-dot" aria-hidden="true">
                  {getInitials(authorName)}
                </span>
              )}
              <span>{authorName}</span>
            </Link>
          ) : (
            <span className="pau">
              {post.author?.image ? (
                <Image
                  src={post.author.image}
                  alt={authorName}
                  width={24}
                  height={24}
                  unoptimized
                  className="h-6 w-6 shrink-0 rounded-full object-cover"
                />
              ) : (
                <span className="pau-dot" aria-hidden="true">
                  {getInitials(authorName)}
                </span>
              )}
              <span>{authorName}</span>
            </span>
          )}
          <Link href={`/blogs/${post.slug}`} className="rd hover:underline">
            Read post
          </Link>
        </div>
      </div>
    </article>
  );
}
