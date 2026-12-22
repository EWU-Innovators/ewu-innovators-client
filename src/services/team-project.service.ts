import type { AxiosInstance } from "axios";
import type {
  CreateTeamProjectPayload,
  TeamProjectItem,
  UpdateTeamProjectPayload,
} from "@/types/team-project.types";

export const teamProjectService = {
  getAll: async (axios: AxiosInstance) => {
    const res = await axios.get<
      { data?: TeamProjectItem[] } | TeamProjectItem[]
    >("/team-projects");
    return Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
  },

  getPublished: async (axios: AxiosInstance) => {
    const res = await axios.get<
      { data?: TeamProjectItem[] } | TeamProjectItem[]
    >("/team-projects/published");
    return Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
  },

  getPending: async (axios: AxiosInstance) => {
    const res = await axios.get<
      { data?: TeamProjectItem[] } | TeamProjectItem[]
    >("/team-projects/pending");
    return Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
  },

  getRejected: async (axios: AxiosInstance) => {
    const res = await axios.get<
      { data?: TeamProjectItem[] } | TeamProjectItem[]
    >("/team-projects/rejected");
    return Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
  },

  create: async (axios: AxiosInstance, payload: CreateTeamProjectPayload) => {
    const res = await axios.post<TeamProjectItem>("/team-projects", payload);
    return res.data;
  },

  update: async (
    axios: AxiosInstance,
    id: string,
    payload: UpdateTeamProjectPayload,
  ) => {
    const res = await axios.patch<TeamProjectItem>(
      `/team-projects/${id}`,
      payload,
    );
    return res.data;
  },

  approve: async (axios: AxiosInstance, id: string) => {
    const res = await axios.patch<TeamProjectItem>(
      `/team-projects/${id}/approve`,
    );
    return res.data;
  },

  reject: async (
    axios: AxiosInstance,
    id: string,
    reasonForRejection: string,
  ) => {
    const res = await axios.patch<TeamProjectItem>(
      `/team-projects/${id}/reject`,
      { reasonForRejection },
    );
    return res.data;
  },

  delete: async (axios: AxiosInstance, id: string) => {
    const res = await axios.delete(`/team-projects/${id}`);
    return res.data;
  },
};
