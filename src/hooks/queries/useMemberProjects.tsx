"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { axiosPublic, useAxiosSecure } from "@/hooks/axios/useAxios";
import type { MemberProject } from "@/types/project.types";
import type {
  CreateProjectInput,
  UpdateProjectInput,
} from "@/validation/project.validation";

export const MY_PROJECTS_QUERY_KEY = ["member-projects", "me"] as const;
export const FEATURED_PROJECTS_QUERY_KEY = [
  "member-projects",
  "featured",
] as const;

export function useFeaturedProjects(userId?: string) {
  return useQuery({
    queryKey: [...FEATURED_PROJECTS_QUERY_KEY, userId ?? "all"] as const,
    queryFn: async () => {
      const endpoint = userId
        ? `/member-projects/featured/${userId}`
        : "/member-projects/featured";
      const response = await axiosPublic.get<{ data: MemberProject[] }>(
        endpoint,
      );
      return response.data.data;
    },
  });
}

export function useMyProjects() {
  const axiosSecure = useAxiosSecure();

  return useQuery({
    queryKey: MY_PROJECTS_QUERY_KEY,
    queryFn: async () => {
      const response = await axiosSecure.get<{ data: MemberProject[] }>(
        "/member-projects/me",
      );
      return response.data.data;
    },
  });
}

export function useCreateProject() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreateProjectInput) => {
      const response = await axiosSecure.post<{ data: MemberProject }>(
        "/member-projects",
        payload,
      );
      return response.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: MY_PROJECTS_QUERY_KEY });
      toast.success("Project added successfully");
    },
    onError: (error) => {
      toast.error(
        error instanceof Error ? error.message : "Failed to add project",
      );
    },
  });
}

export function useUpdateProject() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateProjectInput;
    }) => {
      const response = await axiosSecure.patch<{ data: MemberProject }>(
        `/member-projects/${id}`,
        payload,
      );
      return response.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: MY_PROJECTS_QUERY_KEY });
      toast.success("Project updated successfully");
    },
    onError: (error) => {
      toast.error(
        error instanceof Error ? error.message : "Failed to update project",
      );
    },
  });
}

export function useToggleProjectFeature() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await axiosSecure.patch<{ data: MemberProject }>(
        `/member-projects/${id}/toggle-feature`,
      );
      return response.data.data;
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: MY_PROJECTS_QUERY_KEY });
      const previous = queryClient.getQueryData<MemberProject[]>(
        MY_PROJECTS_QUERY_KEY,
      );

      queryClient.setQueryData<MemberProject[]>(MY_PROJECTS_QUERY_KEY, (old) =>
        old?.map((project) =>
          project.id === id
            ? { ...project, isFeatured: !project.isFeatured }
            : project,
        ),
      );

      return { previous };
    },
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: MY_PROJECTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: FEATURED_PROJECTS_QUERY_KEY });
      toast.success(
        updated.isFeatured
          ? "Project marked as featured"
          : "Project removed from featured",
      );
    },
    onError: (error, _id, context) => {
      if (context?.previous) {
        queryClient.setQueryData(MY_PROJECTS_QUERY_KEY, context.previous);
      }
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to toggle featured status",
      );
    },
  });
}

export function useDeleteProject() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await axiosSecure.delete(`/member-projects/${id}`);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: MY_PROJECTS_QUERY_KEY });
      toast.success("Project deleted");
    },
    onError: (error) => {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete project",
      );
    },
  });
}

export function useUploadProjectImage() {
  const axiosSecure = useAxiosSecure();

  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      const response = await axiosSecure.post<{ data: { url: string } }>(
        "/upload/member-project-image",
        formData,
      );
      return response.data.data.url;
    },
    onSuccess: () => {
      toast.success("Project cover uploaded");
    },
    onError: (error) => {
      toast.error(
        error instanceof Error ? error.message : "Failed to upload cover image",
      );
    },
  });
}
