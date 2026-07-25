import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // A stray package-lock.json in the home directory makes Next infer the
  // wrong workspace root. Pin it to this project.
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
