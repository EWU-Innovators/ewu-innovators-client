import type { TeamShowcaseMember } from "@/types/home.types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api/v1";

export async function getTeamShowcase(): Promise<TeamShowcaseMember[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/team-showcase`, {
      cache: "no-store",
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

export interface PublicTeamItem {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  coverImage: string | null;
  isActive: boolean;
}

export async function getPublicTeams(): Promise<PublicTeamItem[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/teams`, {
      cache: "no-store",
    });
    if (!res.ok) return [];

    const json = (await res.json()) as
      | { data?: PublicTeamItem[] }
      | PublicTeamItem[];
    const list = Array.isArray(json) ? json : (json.data ?? []);
    return list.filter((team) => team.isActive);
  } catch {
    return [];
  }
}
