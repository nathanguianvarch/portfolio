import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Project screenshots (`preview.png`) are served from the GitHub repos,
  // and from GitLab for the project hosted there.
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "raw.githubusercontent.com" },
      { protocol: "https", hostname: "gitlab.com" },
    ],
  },
  // A stray package-lock.json in the home directory makes Next infer the
  // wrong workspace root. Pin it to this project.
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
