export interface MemberProject {
  id: string;
  title: string;
  description: string | null;
  coverImage: string | null;
  liveUrl: string | null;
  githubClientUrl: string | null;
  githubServerUrl: string | null;
  tags: string[];
  isFeatured: boolean;
  userId: string;
  createdAt: string;
  updatedAt: string;
}
