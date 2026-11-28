import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  serverExternalPackages: ["mongodb"],
  turbopack: {
    root: path.resolve(__dirname),
  },
  experimental: {
    cpus: 1,
  },
};

export default nextConfig;
