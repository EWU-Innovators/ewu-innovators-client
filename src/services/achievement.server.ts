import type { AchievementItem } from "@/types/achievement.types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/v1";

export async function getPublishedAchievementBySlug(
  slug: string,
): Promise<AchievementItem | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/achievements/published/${slug}`, {
      next: {
        revalidate: 3600,
        tags: ["achievements", `achievement-${slug}`],
      },
    });
    if (!res.ok) return null;

    const json = (await res.json()) as
      | { data?: AchievementItem }
      | AchievementItem;
    if ("id" in json) return json;
    return json.data ?? null;
  } catch {
    return null;
  }
}
