export type AchievementStatus = "PENDING" | "PUBLISHED" | "REJECTED";

export interface AchievementItem {
  id: string;
  title: string;
  slug: string;
  description?: string | null;
  eventName?: string | null;
  date?: string | null;
  coverImage?: string | null;
  status: AchievementStatus;
  reasonForRejection?: string | null;
  participantIds: string[];
  teamId?: string | null;
  createdById: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAchievementPayload {
  title: string;
  description?: string;
  eventName?: string;
  date?: string;
  coverImage?: string;
  participantIds: string[];
  teamId?: string;
  status?: AchievementStatus;
}

export interface UpdateAchievementPayload {
  title?: string;
  description?: string;
  eventName?: string;
  date?: string;
  coverImage?: string;
  participantIds?: string[];
  teamId?: string;
}
