import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Story images are stored externally until a final storage provider
    // (e.g. Vercel Blob) is chosen; revisit with remotePatterns then.
    unoptimized: true,
  },
};

export default nextConfig;
