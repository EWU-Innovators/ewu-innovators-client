import type { AxiosInstance } from "axios";
import type {
  AchievementItem,
  CreateAchievementPayload,
  UpdateAchievementPayload,
} from "@/types/achievement.types";

export const achievementService = {
  getAll: async (axios: AxiosInstance) => {
    const res = await axios.get<{ data?: AchievementItem[] } | AchievementItem[]>(
      "/achievements",
    );
    return Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
  },

  getPublished: async (axios: AxiosInstance) => {
    const res = await axios.get<{ data?: AchievementItem[] } | AchievementItem[]>(
      "/achievements/published",
    );
    return Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
  },

  getPending: async (axios: AxiosInstance) => {
    const res = await axios.get<{ data?: AchievementItem[] } | AchievementItem[]>(
      "/achievements/pending",
    );
    return Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
  },

  getRejected: async (axios: AxiosInstance) => {
    const res = await axios.get<{ data?: AchievementItem[] } | AchievementItem[]>(
      "/achievements/rejected",
    );
    return Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
  },

  create: async (axios: AxiosInstance, payload: CreateAchievementPayload) => {
    const res = await axios.post<AchievementItem>("/achievements", payload);
    return res.data;
  },

  update: async (
    axios: AxiosInstance,
    id: string,
    payload: UpdateAchievementPayload,
  ) => {
    const res = await axios.patch<AchievementItem>(
      `/achievements/${id}`,
      payload,
    );
    return res.data;
  },

  approve: async (axios: AxiosInstance, id: string) => {
    const res = await axios.patch<AchievementItem>(
      `/achievements/${id}/approve`,
    );
    return res.data;
  },

  reject: async (
    axios: AxiosInstance,
    id: string,
    reasonForRejection: string,
  ) => {
    const res = await axios.patch<AchievementItem>(
      `/achievements/${id}/reject`,
      { reasonForRejection },
    );
    return res.data;
  },

  delete: async (axios: AxiosInstance, id: string) => {
    const res = await axios.delete(`/achievements/${id}`);
    return res.data;
  },
};
