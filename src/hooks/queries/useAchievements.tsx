"use client";
import { revalidateCache } from "@/utils/revalidate";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAxiosSecure } from "@/hooks/axios/useAxios";
import { achievementService } from "@/services/achievement.service";
import { getErrorMessage } from "@/utils/getErrorMessage";
import type {
  CreateAchievementPayload,
  UpdateAchievementPayload,
} from "@/types/achievement.types";

const ACHIEVEMENTS_QUERY_KEY = ["achievements"];
const PUBLISHED_ACHIEVEMENTS_QUERY_KEY = ["achievements", "published"];
const PENDING_ACHIEVEMENTS_QUERY_KEY = ["achievements", "pending"];

export function useAllAchievements(enabled = true) {
  const axios = useAxiosSecure();

  return useQuery({
    queryKey: ACHIEVEMENTS_QUERY_KEY,
    enabled,
    queryFn: () => achievementService.getAll(axios),
  });
}

export function usePublishedAchievements() {
  const axios = useAxiosSecure();

  return useQuery({
    queryKey: PUBLISHED_ACHIEVEMENTS_QUERY_KEY,
    queryFn: () => achievementService.getPublished(axios),
  });
}

export function usePendingAchievements() {
  const axios = useAxiosSecure();

  return useQuery({
    queryKey: PENDING_ACHIEVEMENTS_QUERY_KEY,
    queryFn: () => achievementService.getPending(axios),
  });
}

export function useMyAchievements(userId?: string) {
  const axios = useAxiosSecure();

  return useQuery({
    queryKey: ["achievements", "mine", userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const [published, pending, rejected] = await Promise.all([
        achievementService.getPublished(axios),
        achievementService.getPending(axios),
        achievementService.getRejected(axios),
      ]);
      const myPublished = published.filter(
        (item) => item.createdById === userId,
      );
      return [...myPublished, ...pending, ...rejected];
    },
  });
}

export function useCreateAchievement() {
  const axios = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateAchievementPayload) =>
      achievementService.create(axios, payload),
    onSuccess: () => {
      void revalidateCache(["achievements"]);
      toast.success("Achievement created successfully");
      queryClient.invalidateQueries({ queryKey: ACHIEVEMENTS_QUERY_KEY });
      queryClient.invalidateQueries({
        queryKey: PUBLISHED_ACHIEVEMENTS_QUERY_KEY,
      });
      queryClient.invalidateQueries({
        queryKey: PENDING_ACHIEVEMENTS_QUERY_KEY,
      });
    },
    onError: (err: unknown) => {
      toast.error(getErrorMessage(err, "Failed to create achievement"));
    },
  });
}

export function useUpdateAchievement() {
  const axios = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateAchievementPayload;
    }) => achievementService.update(axios, id, payload),
    onSuccess: () => {
      void revalidateCache(["achievements"]);
      toast.success("Achievement updated successfully");
      queryClient.invalidateQueries({ queryKey: ACHIEVEMENTS_QUERY_KEY });
      queryClient.invalidateQueries({
        queryKey: PUBLISHED_ACHIEVEMENTS_QUERY_KEY,
      });
      queryClient.invalidateQueries({
        queryKey: PENDING_ACHIEVEMENTS_QUERY_KEY,
      });
    },
    onError: (err: unknown) => {
      toast.error(getErrorMessage(err, "Failed to update achievement"));
    },
  });
}

export function useApproveAchievement() {
  const axios = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => achievementService.approve(axios, id),
    onSuccess: () => {
      void revalidateCache(["achievements"]);
      toast.success("Achievement approved");
      queryClient.invalidateQueries({ queryKey: ACHIEVEMENTS_QUERY_KEY });
      queryClient.invalidateQueries({
        queryKey: PUBLISHED_ACHIEVEMENTS_QUERY_KEY,
      });
      queryClient.invalidateQueries({
        queryKey: PENDING_ACHIEVEMENTS_QUERY_KEY,
      });
    },
    onError: (err: unknown) => {
      toast.error(getErrorMessage(err, "Failed to approve achievement"));
    },
  });
}

export function useRejectAchievement() {
  const axios = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      reasonForRejection,
    }: {
      id: string;
      reasonForRejection: string;
    }) => achievementService.reject(axios, id, reasonForRejection),
    onSuccess: () => {
      void revalidateCache(["achievements"]);
      toast.success("Achievement rejected");
      queryClient.invalidateQueries({ queryKey: ACHIEVEMENTS_QUERY_KEY });
      queryClient.invalidateQueries({
        queryKey: PUBLISHED_ACHIEVEMENTS_QUERY_KEY,
      });
      queryClient.invalidateQueries({
        queryKey: PENDING_ACHIEVEMENTS_QUERY_KEY,
      });
    },
    onError: (err: unknown) => {
      toast.error(getErrorMessage(err, "Failed to reject achievement"));
    },
  });
}

export function useDeleteAchievement() {
  const axios = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => achievementService.delete(axios, id),
    onSuccess: () => {
      void revalidateCache(["achievements"]);
      toast.success("Achievement deleted");
      queryClient.invalidateQueries({ queryKey: ACHIEVEMENTS_QUERY_KEY });
      queryClient.invalidateQueries({
        queryKey: PUBLISHED_ACHIEVEMENTS_QUERY_KEY,
      });
      queryClient.invalidateQueries({
        queryKey: PENDING_ACHIEVEMENTS_QUERY_KEY,
      });
    },
    onError: (err: unknown) => {
      toast.error(getErrorMessage(err, "Failed to delete achievement"));
    },
  });
}
