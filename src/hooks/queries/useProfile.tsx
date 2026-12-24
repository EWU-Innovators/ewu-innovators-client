"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "sonner";
import { useAxiosSecure } from "@/hooks/axios/useAxios";
import type { PublicProfile } from "@/types/profile.types";
import type { UpdateProfileInput } from "@/validation/profile.validation";

export const PROFILE_QUERY_KEY = ["my-profile"] as const;

function getErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const msg = (error.response?.data as { message?: string } | undefined)
      ?.message;
    if (typeof msg === "string" && msg.trim()) return msg;
  }
  return fallback;
}

export function useMyProfile() {
  const axiosSecure = useAxiosSecure();

  return useQuery({
    queryKey: PROFILE_QUERY_KEY,
    queryFn: async () => {
      const { data } = await axiosSecure.get<{ data: PublicProfile }>(
        "/profiles/me",
      );
      return data.data;
    },
  });
}

export function useUpdateMyProfile(options?: { showToast?: boolean }) {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: UpdateProfileInput) => {
      const { data } = await axiosSecure.patch<{ data: PublicProfile }>(
        "/profiles/me",
        payload,
      );
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PROFILE_QUERY_KEY });
      if (options?.showToast !== false) {
        toast.success("Profile updated successfully");
      }
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to update profile"));
    },
  });
}

export function useUploadProfileImage() {
  const axiosSecure = useAxiosSecure();

  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      const { data } = await axiosSecure.post<{ data: { url: string } }>(
        "/upload/user-image",
        formData,
      );
      return data.data.url;
    },
    onSuccess: () => {
      toast.success("Profile image uploaded");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to upload profile image"));
    },
  });
}

export function useUploadCoverImage() {
  const axiosSecure = useAxiosSecure();

  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      const { data } = await axiosSecure.post<{ data: { url: string } }>(
        "/upload/cover-image",
        formData,
      );
      return data.data.url;
    },
    onSuccess: () => {
      toast.success("Cover image uploaded");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to upload cover image"));
    },
  });
}
