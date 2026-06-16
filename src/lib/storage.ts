import { mkdir, writeFile } from "fs/promises";
import path from "path";

const STORIES_DIR = path.join(process.cwd(), "public", "stories");

/**
 * Persists story media to local disk under public/stories.
 * Swap this out for Vercel Blob (or similar) once hosting is decided —
 * serverless deployments have an ephemeral/read-only filesystem.
 */
export async function storeStoryImage(
  mediaId: string,
  sourceUrl: string,
): Promise<string> {
  const response = await fetch(sourceUrl);
  if (!response.ok) {
    throw new Error(`Failed to download story media ${mediaId}`);
  }
  const buffer = Buffer.from(await response.arrayBuffer());

  await mkdir(STORIES_DIR, { recursive: true });
  const fileName = `${mediaId}.jpg`;
  await writeFile(path.join(STORIES_DIR, fileName), buffer);

  return `/stories/${fileName}`;
}
