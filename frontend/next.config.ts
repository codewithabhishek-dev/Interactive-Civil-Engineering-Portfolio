import type { NextConfig } from "next";
import { sanityEnvironment } from "../sanity/engineering-projects/env";
import { SANITY_FILES_PATH } from "./src/lib/sanity-files";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" },
    ],
  },
  // Sanity's file CDN rejects cross-origin browser requests, so 3D models are
  // fetched through this same-origin path instead.
  async rewrites() {
    const { projectId, dataset } = sanityEnvironment;
    return [
      {
        source: `${SANITY_FILES_PATH}/:path*`,
        destination: `https://cdn.sanity.io/files/${projectId}/${dataset}/:path*`,
      },
    ];
  },
  async redirects() {
    return ["projects", "about", "expertise", "experience", "contact"].map(
      (id) => ({ source: `/${id}`, destination: `/#${id}`, permanent: false }),
    );
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
