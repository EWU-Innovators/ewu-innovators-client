import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { tags?: string[] };
    const tags = Array.isArray(body.tags) ? body.tags : [];

    for (const tag of tags) {
      if (typeof tag === "string" && tag.trim()) {
        revalidateTag(tag.trim(), "max");
      }
    }

    return NextResponse.json({ revalidated: true, tags });
  } catch {
    return NextResponse.json(
      { revalidated: false, error: "Invalid request" },
      { status: 400 },
    );
  }
}
