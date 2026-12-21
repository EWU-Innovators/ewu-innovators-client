export type PostStatus = "PENDING" | "PUBLISHED" | "REJECTED";

export interface PostItem {
  id: string;
  title: string;
  slug: string;
  content: string;
  coverImage: string | null;
  status: PostStatus;
  reasonForRejection: string | null;
  authorId: string;
  author?: {
    id?: string;
    name?: string | null;
    image?: string | null;
    profile?: {
      username?: string | null;
    } | null;
  };
  createdAt: string;
  updatedAt: string;
}
