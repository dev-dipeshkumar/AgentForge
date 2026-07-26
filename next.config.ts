import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // Apply Cross-Origin Isolation headers to all workspace routes
        // Required for WebContainers (SharedArrayBuffer support)
        source: "/workspace/:path*",
        headers: [
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Embedder-Policy",
            value: "require-corp",
          },
        ],
      },
    ];
  },
  transpilePackages: ["react-resizable-panels"],
};

export default nextConfig;
