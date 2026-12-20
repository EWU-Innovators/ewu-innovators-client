import type { CreatePostInput } from "@/validation/post.validation";
import type { CreateProjectInput } from "@/validation/project.validation";

export interface ProfileProjectItem
  extends Partial<
    Pick<
      CreateProjectInput,
      | "title"
      | "description"
      | "coverImage"
      | "liveUrl"
      | "githubClientUrl"
      | "githubServerUrl"
      | "tags"
    >
  > {
  id: string;
  name?: string;
}

export interface ProfilePostItem
  extends Partial<
    Pick<CreatePostInput, "title" | "content" | "coverImage" | "status">
  > {
  id: string;
  slug?: string;
  excerpt?: string | null;
  category?: string | null;
  createdAt?: string;
  author?: {
    name?: string | null;
    image?: string | null;
    username?: string | null;
    profile?: {
      username?: string | null;
    } | null;
  } | null;
}

export interface ProfileAchievementItem {
  id: string;
  year?: string;
  title?: string;
  description?: string | null;
  track?: string | null;
  image?: string | null;
}

export interface PublicProfile {
  id: string;
  fullName: string;
  username: string;
  studentId: string | null;
  designation: string;
  bio: string | null;
  coverImage?: string | null;
  portfolioUrl?: string | null;
  skills?: string[];
  socialLinks: Record<string, string | undefined> | null;
  createdAt: string;
  updatedAt: string;
  userId: string;
  user: {
    email: string;
    image: string | null;
    memberProjects: ProfileProjectItem[];
    posts: ProfilePostItem[];
    achievements?: ProfileAchievementItem[];
  };
}
