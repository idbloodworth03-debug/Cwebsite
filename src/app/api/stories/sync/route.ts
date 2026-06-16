import { NextRequest, NextResponse } from "next/server";
import { fetchActiveStories } from "@/lib/instagram";
import { storeStoryImage } from "@/lib/storage";
import { prisma } from "@/lib/prisma";

// Vercel Cron triggers GET requests and sends `Authorization: Bearer
// $CRON_SECRET` automatically when CRON_SECRET is set as an env var.
export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const stories = await fetchActiveStories();
  let archived = 0;

  for (const story of stories) {
    const exists = await prisma.story.findUnique({
      where: { igMediaId: story.id },
    });
    if (exists) continue;

    const imageUrl = await storeStoryImage(story.id, story.media_url);
    await prisma.story.create({
      data: {
        igMediaId: story.id,
        imageUrl,
        caption: story.caption ?? null,
        postedAt: new Date(story.timestamp),
      },
    });
    archived += 1;
  }

  return NextResponse.json({ checked: stories.length, archived });
}
