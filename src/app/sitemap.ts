import type { MetadataRoute } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ewuinnovators.com";
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/v1";

interface SlugItem {
  slug?: string;
  updatedAt?: string;
  createdAt?: string;
}

interface MemberItem {
  profile?: {
    username?: string;
  };
  updatedAt?: string;
  createdAt?: string;
}

async function fetchList<T>(endpoint: string): Promise<T[]> {
  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const json = (await res.json()) as { data?: T[] } | T[];
    return Array.isArray(json) ? json : (json.data ?? []);
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about-us`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/team`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/achievements`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blogs`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  const [projects, achievements, posts, members] = await Promise.all([
    fetchList<SlugItem>("/team-projects/published"),
    fetchList<SlugItem>("/achievements/published"),
    fetchList<SlugItem>("/posts/published"),
    fetchList<MemberItem>("/team-showcase"),
  ]);

  const projectRoutes: MetadataRoute.Sitemap = projects
    .filter((item) => item.slug)
    .map((item) => ({
      url: `${SITE_URL}/projects/${item.slug}`,
      lastModified: item.updatedAt
        ? new Date(item.updatedAt)
        : item.createdAt
          ? new Date(item.createdAt)
          : new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  const achievementRoutes: MetadataRoute.Sitemap = achievements
    .filter((item) => item.slug)
    .map((item) => ({
      url: `${SITE_URL}/achievements/${item.slug}`,
      lastModified: item.updatedAt
        ? new Date(item.updatedAt)
        : item.createdAt
          ? new Date(item.createdAt)
          : new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  const postRoutes: MetadataRoute.Sitemap = posts
    .filter((item) => item.slug)
    .map((item) => ({
      url: `${SITE_URL}/blogs/${item.slug}`,
      lastModified: item.updatedAt
        ? new Date(item.updatedAt)
        : item.createdAt
          ? new Date(item.createdAt)
          : new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    }));

  const memberRoutes: MetadataRoute.Sitemap = members
    .filter((item) => item.profile?.username)
    .map((item) => ({
      url: `${SITE_URL}/members/${item.profile?.username}`,
      lastModified: item.updatedAt
        ? new Date(item.updatedAt)
        : item.createdAt
          ? new Date(item.createdAt)
          : new Date(),
      changeFrequency: "weekly",
      priority: 0.6,
    }));

  return [
    ...staticRoutes,
    ...projectRoutes,
    ...achievementRoutes,
    ...postRoutes,
    ...memberRoutes,
  ];
}
