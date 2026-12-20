import type { PublicProfile } from "@/types/profile.types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api/v1";

export async function getPublicProfileByUsername(
  username: string,
): Promise<PublicProfile | null> {
  try {
    const res = await fetch(
      `${API_BASE_URL}/profiles/${encodeURIComponent(username)}`,
      { cache: "no-store" },
    );

    if (!res.ok) return null;

    const json = (await res.json()) as {
      success?: boolean;
      data?: PublicProfile;
    };

    return json.data ?? null;
  } catch {
    return null;
  }
}
