import { FileText } from "lucide-react";
import type { ProfilePostItem } from "@/types/profile.types";
import { stripMarkdown } from "@/utils/stripMarkdown";

interface ProfilePostsSectionProps {
  posts: ProfilePostItem[];
}

export function ProfilePostsSection({ posts }: ProfilePostsSectionProps) {
  return (
    <section className="pt-4 pb-20 px-[var(--pad)]">
      <div className="mx-auto max-w-5xl">
        <div className="mb-5 flex items-center justify-between border-b border-white/8 pb-3">
          <h2 className="font-d text-xl font-bold tracking-tight text-tx sm:text-2xl">
            Posts & Write-ups
          </h2>
          <span className="font-mo text-xs text-mut">{posts.length} total</span>
        </div>

        {posts.length === 0 ? (
          <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-[#06101a]/60 px-5 py-6 text-sm text-mut">
            <FileText
              size={18}
              className="text-cy shrink-0"
              aria-hidden="true"
            />
            <span>No posts published yet.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.id}
                className="rounded-2xl border border-white/10 bg-[#06101a] p-5 transition-colors duration-300 hover:border-cl"
              >
                {post.category ? (
                  <span className="font-mo text-[0.72rem] text-cy">
                    {post.category}
                  </span>
                ) : null}
                <h3 className="mt-1 font-d text-lg font-bold text-tx">
                  {post.title ?? "Untitled Post"}
                </h3>
                {post.excerpt ? (
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#9cb3cb]">
                    {stripMarkdown(post.excerpt)}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
