import { createAuthClient } from "better-auth/react";

const apiUrl =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";
const apiOrigin = new URL(apiUrl).origin;

export const authClient = createAuthClient({
  baseURL: apiOrigin,
  basePath: "/api/v1/auth",
  fetchOptions: {
    credentials: "include",
  },
});

export const { signIn, signUp, useSession, signOut } = authClient;
