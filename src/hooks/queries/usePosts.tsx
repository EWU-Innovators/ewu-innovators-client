"use client";
import { revalidateCache } from "@/utils/revalidate";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { axiosPublic, useAxiosSecure } from "@/hooks/axios/useAxios";
import { getErrorMessage } from "@/utils/getErrorMessage";
import type { PostItem } from "@/types/post.types";
import type {
  CreatePostInput,
  CreateRejectionInput,
  UpdatePostInput,
} from "@/validation/post.validation";

export const MY_POSTS_QUERY_KEY = ["posts", "me"] as const;
export const ALL_POSTS_QUERY_KEY = ["posts", "all"] as const;
export const PUBLISHED_POSTS_QUERY_KEY = ["posts", "published"] as const;
export const MY_PENDING_POSTS_QUERY_KEY = ["posts", "pending"] as const;
export const MY_REJECTED_POSTS_QUERY_KEY = ["posts", "rejected"] as const;

export function useMyPendingPosts() {
  const axiosSecure = useAxiosSecure();

  return useQuery({
    queryKey: MY_PENDING_POSTS_QUERY_KEY,
    queryFn: async () => {
      const response = await axiosSecure.get<{ data: PostItem[] }>(
        "/posts/pending",
      );
      return response.data.data;
    },
  });
}

export function useMyRejectedPosts() {
  const axiosSecure = useAxiosSecure();

  return useQuery({
    queryKey: MY_REJECTED_POSTS_QUERY_KEY,
    queryFn: async () => {
      const response = await axiosSecure.get<{ data: PostItem[] }>(
        "/posts/rejected",
      );
      return response.data.data;
    },
  });
}

export function useMyPosts() {
  const axiosSecure = useAxiosSecure();

  return useQuery({
    queryKey: MY_POSTS_QUERY_KEY,
    queryFn: async () => {
      const [profileRes, pendingRes, rejectedRes] = await Promise.all([
        axiosSecure.get<{ data: { user?: { posts?: PostItem[] } } }>(
          "/profiles/me",
        ),
        axiosSecure.get<{ data: PostItem[] }>("/posts/pending"),
        axiosSecure.get<{ data: PostItem[] }>("/posts/rejected"),
      ]);

      const map = new Map<string, PostItem>();
      for (const post of profileRes.data.data.user?.posts ?? []) {
        map.set(post.id, post);
      }
      for (const post of pendingRes.data.data ?? []) {
        map.set(post.id, post);
      }
      for (const post of rejectedRes.data.data ?? []) {
        map.set(post.id, post);
      }

      return Array.from(map.values()).sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    },
  });
}

export function useCreatePost() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreatePostInput) => {
      const response = await axiosSecure.post<{ data: PostItem }>(
        "/posts",
        payload,
      );
      return response.data.data;
    },
    onSuccess: () => {
      void revalidateCache(["posts"]);
      queryClient.invalidateQueries({ queryKey: MY_POSTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: MY_PENDING_POSTS_QUERY_KEY });
      toast.success("Post submitted successfully");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to create post"));
    },
  });
}

export function useUpdatePost() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdatePostInput;
    }) => {
      const response = await axiosSecure.patch<{ data: PostItem }>(
        `/posts/${id}`,
        payload,
      );
      return response.data.data;
    },
    onSuccess: () => {
      void revalidateCache(["posts"]);
      queryClient.invalidateQueries({ queryKey: MY_POSTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: MY_PENDING_POSTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: MY_REJECTED_POSTS_QUERY_KEY });
      toast.success("Post updated successfully");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to update post"));
    },
  });
}

export function useDeletePost() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await axiosSecure.delete(`/posts/${id}`);
      return id;
    },
    onSuccess: () => {
      void revalidateCache(["posts"]);
      queryClient.invalidateQueries({ queryKey: ALL_POSTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: PUBLISHED_POSTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: MY_POSTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: MY_PENDING_POSTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: MY_REJECTED_POSTS_QUERY_KEY });
      toast.success("Post deleted");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to delete post"));
    },
  });
}

export function useUploadPostImage() {
  const axiosSecure = useAxiosSecure();

  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      const response = await axiosSecure.post<{ data: { url: string } }>(
        "/upload/post-image",
        formData,
      );
      return response.data.data.url;
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to upload cover image"));
    },
  });
}

export function usePublishedPosts() {
  return useQuery({
    queryKey: PUBLISHED_POSTS_QUERY_KEY,
    queryFn: async () => {
      const response = await axiosPublic.get<{ data: PostItem[] }>(
        "/posts/published",
      );
      return response.data.data;
    },
  });
}

export function useAllPosts(enabled = true) {
  const axiosSecure = useAxiosSecure();

  return useQuery({
    queryKey: ALL_POSTS_QUERY_KEY,
    enabled,
    queryFn: async () => {
      const response = await axiosSecure.get<{ data: PostItem[] }>("/posts");
      return response.data.data;
    },
  });
}

export function useApprovePost() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await axiosSecure.patch<{ data: PostItem }>(
        `/posts/${id}/approve`,
      );
      return response.data.data;
    },
    onSuccess: () => {
      void revalidateCache(["posts"]);
      queryClient.invalidateQueries({ queryKey: ALL_POSTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: PUBLISHED_POSTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: MY_POSTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: MY_PENDING_POSTS_QUERY_KEY });
      toast.success("Post approved and published");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to approve post"));
    },
  });
}

export function useRejectPost() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      payload,
    }: {
      id: string;
      payload: CreateRejectionInput;
    }) => {
      const response = await axiosSecure.patch<{ data: PostItem }>(
        `/posts/${id}/reject`,
        payload,
      );
      return response.data.data;
    },
    onSuccess: () => {
      void revalidateCache(["posts"]);
      queryClient.invalidateQueries({ queryKey: ALL_POSTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: PUBLISHED_POSTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: MY_POSTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: MY_PENDING_POSTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: MY_REJECTED_POSTS_QUERY_KEY });
      toast.success("Post rejected");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to reject post"));
    },
  });
}
