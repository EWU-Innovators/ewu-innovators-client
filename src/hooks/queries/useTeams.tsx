"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { axiosPublic, useAxiosSecure } from "@/hooks/axios/useAxios";
import type {
  TeamItem,
  TeamMemberItem,
  TeamPosition,
} from "@/types/team.types";

export const TEAMS_QUERY_KEY = ["teams"] as const;
export const teamMembersQueryKey = (teamId: string) =>
  ["teams", teamId, "members"] as const;

export function useTeams() {
  return useQuery({
    queryKey: TEAMS_QUERY_KEY,
    queryFn: async () => {
      const response = await axiosPublic.get<{ data: TeamItem[] }>("/teams");
      return response.data.data;
    },
  });
}

export interface MyTeamMembership {
  id: string;
  userId: string;
  position: "LEAD" | "MEMBER";
  joinedAt: string;
  user: {
    name: string;
    email: string;
    image?: string | null;
    profile?: { username?: string | null } | null;
    role?: { id: string; name: string } | null;
  };
}

export interface MyTeamItem {
  id: string;
  name: string;
  description?: string | null;
  coverImage?: string | null;
  memberships: MyTeamMembership[];
}

export function useMyTeams() {
  const axiosSecure = useAxiosSecure();

  return useQuery({
    queryKey: ["teams", "me"],
    queryFn: async () => {
      const response = await axiosSecure.get<{ data: MyTeamItem[] }>(
        "/teams/me",
      );
      return response.data.data ?? [];
    },
  });
}

export function useTeamMembers(teamId: string | null) {
  return useQuery({
    queryKey: teamMembersQueryKey(teamId ?? ""),
    enabled: Boolean(teamId),
    queryFn: async () => {
      const response = await axiosPublic.get<{
        data?: TeamMemberItem[] | Record<string, unknown>;
      }>(`/teams/${teamId}/members`);
      const raw = response.data?.data ?? response.data;
      if (Array.isArray(raw)) return raw;
      if (raw && typeof raw === "object") {
        const arr = Object.values(raw).find((val) => Array.isArray(val));
        if (Array.isArray(arr)) return arr as TeamMemberItem[];
      }
      return [];
    },
  });
}

export function useCreateTeam() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: {
      name: string;
      description: string;
      coverImage?: string;
    }) => {
      const response = await axiosSecure.post<{ data: TeamItem }>(
        "/teams",
        payload,
      );
      return response.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TEAMS_QUERY_KEY });
      toast.success("Team created successfully");
    },
    onError: (error) => {
      toast.error(
        error instanceof Error ? error.message : "Failed to create team",
      );
    },
  });
}

export function useUpdateTeam() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      teamId,
      payload,
    }: {
      teamId: string;
      payload: {
        name?: string;
        description?: string;
        coverImage?: string;
        isActive?: boolean;
      };
    }) => {
      const response = await axiosSecure.patch<{ data: TeamItem }>(
        `/teams/${teamId}`,
        payload,
      );
      return response.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TEAMS_QUERY_KEY });
      toast.success("Team updated successfully");
    },
    onError: (error) => {
      toast.error(
        error instanceof Error ? error.message : "Failed to update team",
      );
    },
  });
}

export function useDeleteTeam() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (teamId: string) => {
      await axiosSecure.delete(`/teams/${teamId}`);
      return teamId;
    },
    onMutate: async (teamId) => {
      await queryClient.cancelQueries({ queryKey: TEAMS_QUERY_KEY });
      const previous = queryClient.getQueryData<TeamItem[]>(TEAMS_QUERY_KEY);
      queryClient.setQueryData<TeamItem[]>(TEAMS_QUERY_KEY, (old) =>
        old?.filter((team) => team.id !== teamId),
      );
      return { previous };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TEAMS_QUERY_KEY });
      toast.success("Team deleted");
    },
    onError: (error, _teamId, context) => {
      if (context?.previous) {
        queryClient.setQueryData(TEAMS_QUERY_KEY, context.previous);
      }
      toast.error(
        error instanceof Error ? error.message : "Failed to delete team",
      );
    },
  });
}

export function useAddTeamMember(teamId: string) {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: {
      userId: string;
      position?: TeamPosition;
    }) => {
      const response = await axiosSecure.post<{ data: TeamMemberItem }>(
        `/teams/${teamId}/members`,
        payload,
      );
      return response.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: teamMembersQueryKey(teamId) });
      toast.success("Member added to team");
    },
    onError: (error) => {
      toast.error(
        error instanceof Error ? error.message : "Failed to add member",
      );
    },
  });
}

export function useUpdateTeamMemberPosition(teamId: string) {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      userId,
      position,
    }: {
      userId: string;
      position: TeamPosition;
    }) => {
      const response = await axiosSecure.patch<{ data: TeamMemberItem }>(
        `/teams/${teamId}/members/${userId}`,
        { position },
      );
      return response.data.data;
    },
    onMutate: async ({ userId, position }) => {
      const key = teamMembersQueryKey(teamId);
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData<TeamMemberItem[]>(key);
      queryClient.setQueryData<TeamMemberItem[]>(key, (old) =>
        old?.map((m) => (m.userId === userId ? { ...m, position } : m)),
      );
      return { previous };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: teamMembersQueryKey(teamId) });
      toast.success("Member position updated");
    },
    onError: (error, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(teamMembersQueryKey(teamId), context.previous);
      }
      toast.error(
        error instanceof Error ? error.message : "Failed to update position",
      );
    },
  });
}

export function useRemoveTeamMember(teamId: string) {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userId: string) => {
      await axiosSecure.delete(`/teams/${teamId}/members/${userId}`);
      return userId;
    },
    onMutate: async (userId) => {
      const key = teamMembersQueryKey(teamId);
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData<TeamMemberItem[]>(key);
      queryClient.setQueryData<TeamMemberItem[]>(key, (old) =>
        old?.filter((m) => m.userId !== userId),
      );
      return { previous };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: teamMembersQueryKey(teamId) });
      toast.success("Member removed from team");
    },
    onError: (error, _userId, context) => {
      if (context?.previous) {
        queryClient.setQueryData(teamMembersQueryKey(teamId), context.previous);
      }
      toast.error(
        error instanceof Error ? error.message : "Failed to remove member",
      );
    },
  });
}

export function useUploadTeamCoverImage() {
  const axiosSecure = useAxiosSecure();

  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      const response = await axiosSecure.post<{ data: { url: string } }>(
        "/upload/team-cover-image",
        formData,
      );
      return response.data.data.url;
    },
    onError: (error) => {
      toast.error(
        error instanceof Error ? error.message : "Failed to upload cover image",
      );
    },
  });
}
