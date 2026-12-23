export type TeamProjectStatus = "PENDING" | "PUBLISHED" | "REJECTED";

export interface TeamProjectItem {
  id: string;
  title: string;
  slug: string;
  description?: string | null;
  coverImage?: string | null;
  liveUrl?: string | null;
  githubClientUrl?: string | null;
  githubServerUrl?: string | null;
  tags: string[];
  participantIds: string[];
  status: TeamProjectStatus;
  reasonForRejection?: string | null;
  teamId?: string | null;
  createdById: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTeamProjectPayload {
  title: string;
  description?: string;
  coverImage?: string;
  liveUrl?: string;
  githubClientUrl?: string;
  githubServerUrl?: string;
  tags?: string[];
  participantIds: string[];
  teamId?: string;
  status?: TeamProjectStatus;
}

export interface UpdateTeamProjectPayload {
  title?: string;
  description?: string;
  coverImage?: string;
  liveUrl?: string;
  githubClientUrl?: string;
  githubServerUrl?: string;
  tags?: string[];
  participantIds?: string[];
  teamId?: string;
}
