import type { TeamProjectItem } from "@/types/team-project.types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api/v1";

export async function getPublishedTeamProjectById(
  id: string,
): Promise<TeamProjectItem | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/team-projects/published/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;

    const json = (await res.json()) as
      | { data?: TeamProjectItem }
      | TeamProjectItem;
    if ("id" in json) return json;
    return json.data ?? null;
  } catch {
    return null;
  }
}
