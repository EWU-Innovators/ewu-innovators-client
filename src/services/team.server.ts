import type { TeamShowcaseMember } from "@/types/home.types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api/v1";

export async function getTeamShowcase(): Promise<TeamShowcaseMember[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/team-showcase`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];

    const json = (await res.json()) as
      | { data?: TeamShowcaseMember[] }
      | TeamShowcaseMember[];
    return Array.isArray(json) ? json : (json.data ?? []);
  } catch {
    return [];
  }
}
