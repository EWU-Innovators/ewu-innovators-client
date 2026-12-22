"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAxiosSecure } from "@/hooks/axios/useAxios";
import { teamProjectService } from "@/services/team-project.service";
import type {
  CreateTeamProjectPayload,
  UpdateTeamProjectPayload,
} from "@/types/team-project.types";
import { getErrorMessage } from "@/utils/getErrorMessage";

const TEAM_PROJECTS_QUERY_KEY = ["team-projects"];
const PUBLISHED_TEAM_PROJECTS_QUERY_KEY = ["team-projects", "published"];

export function useAllTeamProjects(enabled = true) {
  const axios = useAxiosSecure();

  return useQuery({
    queryKey: TEAM_PROJECTS_QUERY_KEY,
    enabled,
    queryFn: () => teamProjectService.getAll(axios),
  });
}

export function usePublishedTeamProjects() {
  const axios = useAxiosSecure();

  return useQuery({
    queryKey: PUBLISHED_TEAM_PROJECTS_QUERY_KEY,
    queryFn: () => teamProjectService.getPublished(axios),
  });
}

export function useMyTeamProjects(userId?: string) {
  const axios = useAxiosSecure();

  return useQuery({
    queryKey: ["team-projects", "mine", userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const [published, pending, rejected] = await Promise.all([
        teamProjectService.getPublished(axios),
        teamProjectService.getPending(axios),
        teamProjectService.getRejected(axios),
      ]);
      const myPublished = published.filter(
        (item) => item.createdById === userId,
      );
      return [...myPublished, ...pending, ...rejected];
    },
  });
}

export function useCreateTeamProject() {
  const axios = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateTeamProjectPayload) =>
      teamProjectService.create(axios, payload),
    onSuccess: () => {
      toast.success("Team project created successfully");
      queryClient.invalidateQueries({ queryKey: TEAM_PROJECTS_QUERY_KEY });
    },
    onError: (err: unknown) => {
      toast.error(getErrorMessage(err, "Failed to create team project"));
    },
  });
}

export function useUpdateTeamProject() {
  const axios = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateTeamProjectPayload;
    }) => teamProjectService.update(axios, id, payload),
    onSuccess: () => {
      toast.success("Team project updated successfully");
      queryClient.invalidateQueries({ queryKey: TEAM_PROJECTS_QUERY_KEY });
    },
    onError: (err: unknown) => {
      toast.error(getErrorMessage(err, "Failed to update team project"));
    },
  });
}

export function useDeleteTeamProject() {
  const axios = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => teamProjectService.delete(axios, id),
    onSuccess: () => {
      toast.success("Team project deleted");
      queryClient.invalidateQueries({ queryKey: TEAM_PROJECTS_QUERY_KEY });
    },
    onError: (err: unknown) => {
      toast.error(getErrorMessage(err, "Failed to delete team project"));
    },
  });
}
