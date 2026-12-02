import type { PostItem } from "@/types/home.types";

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
  return (
    <a className="pcd" href={post.href}>
      <div className="cov">
        <b>{post.glyph}</b>
      </div>
      <div className="pbd">
        <div className="mt">
          <span>{post.category}</span>
          <span>{post.date}</span>
        </div>
        <h4>{post.title}</h4>
        <p>{post.excerpt}</p>
        <div className="pft">
          <span className="pau">
            <span className="pau-dot" aria-hidden="true">
              {getInitials(post.author)}
            </span>
            <span>{post.author}</span>
          </span>
          <span className="rd">Read post</span>
        </div>
      </div>
    </a>
  );
}
