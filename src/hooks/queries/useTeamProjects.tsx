"use client";
import { revalidateCache } from "@/utils/revalidate";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { axiosPublic, useAxiosSecure } from "@/hooks/axios/useAxios";
import type {
  CreateTeamProjectPayload,
  TeamProjectItem,
  UpdateTeamProjectPayload,
} from "@/types/team-project.types";
import { getErrorMessage } from "@/utils/getErrorMessage";

const TEAM_PROJECTS_QUERY_KEY = ["team-projects"];
const PUBLISHED_TEAM_PROJECTS_QUERY_KEY = ["team-projects", "published"];

export function useAllTeamProjects(enabled = true) {
  const axiosSecure = useAxiosSecure();

  return useQuery({
    queryKey: TEAM_PROJECTS_QUERY_KEY,
    enabled,
    queryFn: async () => {
      const response = await axiosSecure.get<{ data: TeamProjectItem[] }>(
        "/team-projects",
      );
      return response.data.data;
    },
  });
}

export function usePublishedTeamProjects() {
  return useQuery({
    queryKey: PUBLISHED_TEAM_PROJECTS_QUERY_KEY,
    queryFn: async () => {
      const response = await axiosPublic.get<{ data: TeamProjectItem[] }>(
        "/team-projects/published",
      );
      return response.data.data;
    },
  });
}

export function useMyTeamProjects(userId?: string) {
  const axiosSecure = useAxiosSecure();

  return useQuery({
    queryKey: ["team-projects", "mine", userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const [publishedRes, pendingRes, rejectedRes] = await Promise.all([
        axiosSecure.get<{ data: TeamProjectItem[] }>(
          "/team-projects/published",
        ),
        axiosSecure.get<{ data: TeamProjectItem[] }>("/team-projects/pending"),
        axiosSecure.get<{ data: TeamProjectItem[] }>("/team-projects/rejected"),
      ]);
      const myPublished = publishedRes.data.data.filter(
        (item) => item.createdById === userId,
      );
      return [
        ...myPublished,
        ...pendingRes.data.data,
        ...rejectedRes.data.data,
      ];
    },
  });
}

export function useCreateTeamProject() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreateTeamProjectPayload) => {
      const response = await axiosSecure.post<{ data: TeamProjectItem }>(
        "/team-projects",
        payload,
      );
      return response.data.data;
    },
    onSuccess: () => {
      void revalidateCache(["projects"]);
      toast.success("Team project created successfully");
      queryClient.invalidateQueries({ queryKey: TEAM_PROJECTS_QUERY_KEY });
    },
    onError: (err: unknown) => {
      toast.error(getErrorMessage(err, "Failed to create team project"));
    },
  });
}

export function useUpdateTeamProject() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateTeamProjectPayload;
    }) => {
      const response = await axiosSecure.patch<{ data: TeamProjectItem }>(
        `/team-projects/${id}`,
        payload,
      );
      return response.data.data;
    },
    onSuccess: () => {
      void revalidateCache(["projects"]);
      toast.success("Team project updated successfully");
      queryClient.invalidateQueries({ queryKey: TEAM_PROJECTS_QUERY_KEY });
    },
    onError: (err: unknown) => {
      toast.error(getErrorMessage(err, "Failed to update team project"));
    },
  });
}

export function useApproveTeamProject() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await axiosSecure.patch<{ data: TeamProjectItem }>(
        `/team-projects/${id}/approve`,
      );
      return response.data.data;
    },
    onSuccess: () => {
      void revalidateCache(["projects"]);
      toast.success("Team project approved");
      queryClient.invalidateQueries({ queryKey: TEAM_PROJECTS_QUERY_KEY });
    },
    onError: (err: unknown) => {
      toast.error(getErrorMessage(err, "Failed to approve team project"));
    },
  });
}

export function useRejectTeamProject() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      reasonForRejection,
    }: {
      id: string;
      reasonForRejection: string;
    }) => {
      const response = await axiosSecure.patch<{ data: TeamProjectItem }>(
        `/team-projects/${id}/reject`,
        { reasonForRejection },
      );
      return response.data.data;
    },
    onSuccess: () => {
      void revalidateCache(["projects"]);
      toast.success("Team project rejected");
      queryClient.invalidateQueries({ queryKey: TEAM_PROJECTS_QUERY_KEY });
    },
    onError: (err: unknown) => {
      toast.error(getErrorMessage(err, "Failed to reject team project"));
    },
  });
}

export function useDeleteTeamProject() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await axiosSecure.delete(`/team-projects/${id}`);
    },
    onSuccess: () => {
      void revalidateCache(["projects"]);
      toast.success("Team project deleted");
      queryClient.invalidateQueries({ queryKey: TEAM_PROJECTS_QUERY_KEY });
    },
    onError: (err: unknown) => {
      toast.error(getErrorMessage(err, "Failed to delete team project"));
    },
  });
}

export function useUploadTeamProjectImage() {
  const axiosSecure = useAxiosSecure();

  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      const response = await axiosSecure.post<{ data: { url: string } }>(
        "/upload/team-project-image",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } },
      );
      return response.data.data.url;
    },
    onError: (err: unknown) => {
      toast.error(getErrorMessage(err, "Failed to upload image"));
    },
  });
}
