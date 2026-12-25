export interface PublishedPostDetail {
  id: string;
  title: string;
  slug: string;
  content: string;
  coverImage: string | null;
  status: "PUBLISHED" | "PENDING" | "REJECTED";
  createdAt: string;
  updatedAt: string;
  authorId: string;
  author?: {
    id: string;
    name: string;
    image: string | null;
    profile?: {
      username: string | null;
      designation: string | null;
    } | null;
  } | null;
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/v1";

export async function getPublishedPostBySlug(
  slug: string,
): Promise<PublishedPostDetail | null> {
  try {
    const res = await fetch(
      `${API_BASE_URL}/posts/slug/${encodeURIComponent(slug)}`,
      {
        next: {
          revalidate: 3600,
          tags: ["posts", `post-${slug}`],
        },
      },
    );
    if (!res.ok) return null;

    const json = (await res.json()) as
      | { data?: PublishedPostDetail }
      | PublishedPostDetail;
    return "data" in json ? (json.data ?? null) : (json as PublishedPostDetail);
  } catch {
    return null;
  }
}
