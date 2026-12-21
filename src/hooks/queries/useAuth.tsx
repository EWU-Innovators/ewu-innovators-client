"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { axiosPublic, useAxiosSecure } from "@/hooks/axios/useAxios";
import { signIn } from "@/lib/auth-client";
import type { UserRole } from "@/types/dashboard.types";
import type { LoginInput } from "@/validation/auth.validation";

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  roleId?: string;
  role?: {
    id: string;
    name: UserRole;
  } | null;
}

export function useAcceptInvitation(onSuccessRedirect: () => void) {
  return useMutation({
    mutationFn: async (payload: {
      name: string;
      email: string;
      password: string;
      token: string;
    }) => {
      const response = await axiosPublic.post(
        "/users/accept-invitation",
        payload,
      );
      return response.data;
    },
    onSuccess: () => {
      toast.success("Account created! Please sign in.");
      onSuccessRedirect();
    },
    onError: (error) => {
      toast.error(
        error instanceof Error ? error.message : "Failed to accept invitation",
      );
    },
  });
}

export interface InvitationItem {
  id: string;
  email: string;
  designation: string | null;
  token?: string;
  isUsed: boolean;
  expiresAt: string;
  createdAt: string;
}

export const INVITATIONS_QUERY_KEY = ["users", "invitations"] as const;

export function useInvitations() {
  const axiosSecure = useAxiosSecure();

  return useQuery({
    queryKey: INVITATIONS_QUERY_KEY,
    queryFn: async () => {
      const response = await axiosSecure.get<{ data: InvitationItem[] }>(
        "/users/invitations",
      );
      return response.data.data;
    },
  });
}

export function useSendInvitation() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: { email: string; designation: string }) => {
      const response = await axiosSecure.post(
        "/users/send-invitation",
        payload,
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: INVITATIONS_QUERY_KEY });
      toast.success("Invitation sent successfully");
    },
    onError: (error) => {
      toast.error(
        error instanceof Error ? error.message : "Failed to send invitation",
      );
    },
  });
}

export function useDeleteInvitation() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (email: string) => {
      await axiosSecure.delete(
        `/users/invitations/${encodeURIComponent(email)}`,
      );
      return email;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: INVITATIONS_QUERY_KEY });
      toast.success("Invitation deleted");
    },
    onError: (error) => {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete invitation",
      );
    },
  });
}

export function useCurrentUser() {
  const axiosSecure = useAxiosSecure();

  return useQuery({
    queryKey: ["current-user"],
    queryFn: async () => {
      const { data } = await axiosSecure.get<{ data: CurrentUser }>(
        "/users/me",
      );
      return data.data;
    },
  });
}

export function useLogin(onSuccessRedirect: () => void) {
  return useMutation({
    mutationFn: async (values: LoginInput) => {
      const result = await signIn.email({
        email: values.email,
        password: values.password,
      });

      if (result.error) {
        throw new Error(result.error.message || "Invalid email or password");
      }

      return result.data;
    },
    onSuccess: () => {
      toast.success("Signed in successfully");
      onSuccessRedirect();
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : "Failed to sign in");
    },
  });
}
