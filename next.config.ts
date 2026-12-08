import type { NextConfig } from "next";

// Static site: `npm run build` writes plain HTML to /out, which can go on any host.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
};

export default nextConfig;
