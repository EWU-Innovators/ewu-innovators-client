"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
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
        error instanceof Error
          ? error.message
          : "Failed to accept invitation",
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
