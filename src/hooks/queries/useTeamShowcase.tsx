"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { axiosPublic, useAxiosSecure } from "@/hooks/axios/useAxios";
import type {
  ProfileSelectOption,
  TeamShowcaseItem,
} from "@/types/team-showcase.types";

export const TEAM_SHOWCASE_QUERY_KEY = ["team-showcase"] as const;
export const ALL_PROFILES_SELECT_KEY = ["profiles", "all-select"] as const;

export function useTeamShowcaseList() {
  return useQuery({
    queryKey: TEAM_SHOWCASE_QUERY_KEY,
    queryFn: async () => {
      const response = await axiosPublic.get<{ data: TeamShowcaseItem[] }>(
        "/team-showcase",
      );
      return response.data.data;
    },
  });
}

export function useAllProfilesForSelect(enabled = true) {
  const axiosSecure = useAxiosSecure();

  return useQuery({
    queryKey: ALL_PROFILES_SELECT_KEY,
    enabled,
    queryFn: async () => {
      const response = await axiosSecure.get<{ data: ProfileSelectOption[] }>(
        "/profiles",
      );
      return response.data.data;
    },
  });
}

export function useCreateTeamShowcase() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: {
      image: string;
      displayOrder: number;
      profileId: string;
    }) => {
      const response = await axiosSecure.post<{ data: TeamShowcaseItem }>(
        "/team-showcase",
        payload,
      );
      return response.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TEAM_SHOWCASE_QUERY_KEY });
      toast.success("Member added to Team Showcase");
    },
    onError: (error) => {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to add showcase member",
      );
    },
  });
}

export function useUpdateTeamShowcase() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      payload,
    }: {
      id: string;
      payload: {
        image?: string;
        displayOrder?: number;
        designation?: string;
      };
    }) => {
      const response = await axiosSecure.patch<{ data: TeamShowcaseItem }>(
        `/team-showcase/${id}`,
        payload,
      );
      return response.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TEAM_SHOWCASE_QUERY_KEY });
      toast.success("Showcase member updated");
    },
    onError: (error) => {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update showcase member",
      );
    },
  });
}

export function useDeleteTeamShowcase() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await axiosSecure.delete(`/team-showcase/${id}`);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TEAM_SHOWCASE_QUERY_KEY });
      toast.success("Member removed from Team Showcase");
    },
    onError: (error) => {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to remove showcase member",
      );
    },
  });
}

export function useUploadTeamShowcaseImage() {
  const axiosSecure = useAxiosSecure();

  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      const response = await axiosSecure.post<{ data: { url: string } }>(
        "/upload/team-showcase-image",
        formData,
      );
      return response.data.data.url;
    },
    onError: (error) => {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to upload showcase image",
      );
    },
  });
}
