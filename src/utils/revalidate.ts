"use server";

import { revalidateTag } from "next/cache";

export async function revalidateCache(tags: string[]): Promise<void> {
  for (const tag of tags) {
    if (typeof tag === "string" && tag.trim()) {
      revalidateTag(tag.trim(), { expire: 0 });
    }
  }
}
