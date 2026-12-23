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
  createdAt: string;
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

export interface MemberUser {
  id: string;
  name: string;
  email: string;
  image: string | null;
  status: "ACTIVE" | "SUSPENDED";
  roleId: string;
  role: {
    id: string;
    name: "SUPER_ADMIN" | "ADMIN" | "MEMBER";
  };
  createdAt: string;
  updatedAt: string;
}

export const ALL_USERS_QUERY_KEY = ["users", "all"] as const;

export function useAllUsers() {
  const axiosSecure = useAxiosSecure();

  return useQuery({
    queryKey: ALL_USERS_QUERY_KEY,
    queryFn: async () => {
      const response = await axiosSecure.get<{ data: MemberUser[] }>("/users");
      return response.data.data;
    },
  });
}

export function useChangeUserRole() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      role,
    }: {
      id: string;
      role: "SUPER_ADMIN" | "ADMIN" | "MEMBER";
    }) => {
      const response = await axiosSecure.patch(`/users/change-role/${id}`, {
        role,
      });
      return response.data;
    },
    onMutate: async ({ id, role }) => {
      await queryClient.cancelQueries({ queryKey: ALL_USERS_QUERY_KEY });
      const previous =
        queryClient.getQueryData<MemberUser[]>(ALL_USERS_QUERY_KEY);

      queryClient.setQueryData<MemberUser[]>(ALL_USERS_QUERY_KEY, (old) =>
        old?.map((user) =>
          user.id === id
            ? { ...user, role: { ...user.role, name: role } }
            : user,
        ),
      );

      return { previous };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ALL_USERS_QUERY_KEY });
      toast.success("Member role updated");
    },
    onError: (error, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(ALL_USERS_QUERY_KEY, context.previous);
      }
      toast.error(
        error instanceof Error ? error.message : "Failed to update role",
      );
    },
  });
}

export function useChangeUserStatus() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      status,
    }: {
      id: string;
      status: "ACTIVE" | "SUSPENDED";
    }) => {
      const response = await axiosSecure.patch(`/users/status/${id}`, {
        status,
      });
      return response.data;
    },
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: ALL_USERS_QUERY_KEY });
      const previous =
        queryClient.getQueryData<MemberUser[]>(ALL_USERS_QUERY_KEY);

      queryClient.setQueryData<MemberUser[]>(ALL_USERS_QUERY_KEY, (old) =>
        old?.map((user) => (user.id === id ? { ...user, status } : user)),
      );

      return { previous };
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ALL_USERS_QUERY_KEY });
      toast.success(
        variables.status === "SUSPENDED"
          ? "Member suspended"
          : "Member activated",
      );
    },
    onError: (error, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(ALL_USERS_QUERY_KEY, context.previous);
      }
      toast.error(
        error instanceof Error ? error.message : "Failed to update status",
      );
    },
  });
}

export function useDeleteUser() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await axiosSecure.delete(`/users/${id}`);
      return id;
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ALL_USERS_QUERY_KEY });
      const previous =
        queryClient.getQueryData<MemberUser[]>(ALL_USERS_QUERY_KEY);

      queryClient.setQueryData<MemberUser[]>(ALL_USERS_QUERY_KEY, (old) =>
        old?.filter((user) => user.id !== id),
      );

      return { previous };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ALL_USERS_QUERY_KEY });
      toast.success("Member deleted");
    },
    onError: (error, _id, context) => {
      if (context?.previous) {
        queryClient.setQueryData(ALL_USERS_QUERY_KEY, context.previous);
      }
      toast.error(
        error instanceof Error ? error.message : "Failed to delete member",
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
