"use client";

import axios from "axios";
import { useEffect } from "react";
import { signOut } from "@/lib/auth-client";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api/v1";

export const axiosPublic = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

export const axiosSecure = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

export function useAxiosSecure() {
  useEffect(() => {
    const interceptorId = axiosSecure.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (axios.isAxiosError(error) && error.response?.status === 403) {
          await signOut();
          window.location.href = "/login";
        }
        return Promise.reject(error);
      },
    );

    return () => {
      axiosSecure.interceptors.response.eject(interceptorId);
    };
  }, []);

  return axiosSecure;
}
