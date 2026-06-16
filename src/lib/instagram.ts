export type InstagramStoryMedia = {
  id: string;
  media_url: string;
  media_type: "IMAGE" | "VIDEO";
  caption?: string;
  timestamp: string;
};

const GRAPH_API_VERSION = "v21.0";

export async function fetchActiveStories(): Promise<InstagramStoryMedia[]> {
  const igUserId = process.env.IG_USER_ID;
  const accessToken = process.env.IG_ACCESS_TOKEN;

  if (!igUserId || !accessToken) {
    throw new Error("IG_USER_ID and IG_ACCESS_TOKEN must be set");
  }

  const url = new URL(
    `https://graph.facebook.com/${GRAPH_API_VERSION}/${igUserId}/stories`,
  );
  url.searchParams.set(
    "fields",
    "id,media_url,media_type,caption,timestamp",
  );
  url.searchParams.set("access_token", accessToken);

  const response = await fetch(url.toString());
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Instagram Graph API error (${response.status}): ${body}`);
  }

  const data = (await response.json()) as { data: InstagramStoryMedia[] };
  return data.data;
}
