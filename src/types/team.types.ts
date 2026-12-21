export interface TeamItem {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  coverImage: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export type TeamPosition = "LEAD" | "MEMBER";

export interface TeamMemberItem {
  id: string;
  position: TeamPosition;
  userId: string;
  teamId: string;
  user: {
    id: string;
    name: string;
    email: string;
    image: string | null;
  };
}
