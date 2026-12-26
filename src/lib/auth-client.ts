import { createAuthClient } from "better-auth/react";
import { emailOTPClient } from "better-auth/client/plugins";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/v1";
const apiOrigin = new URL(apiUrl).origin;

export const authClient = createAuthClient({
  baseURL: apiOrigin,
  basePath: "/v1/auth",
  plugins: [emailOTPClient()],
  fetchOptions: {
    credentials: "include",
  },
});

export const { signIn, signUp, useSession, signOut } = authClient;
