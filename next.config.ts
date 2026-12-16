import type { NextConfig } from "next";

// Your own Cloudinary account, plus the one the existing project images use
const cloudinaryClouds = new Set(["njq5pi5g", process.env.CLOUDINARY_CLOUD_NAME].filter(Boolean) as string[]);

const nextConfig: NextConfig = {
  reactStrictMode: true,

  images: {
    remotePatterns: [...cloudinaryClouds].map((cloud) => ({
      protocol: "https" as const,
      hostname: "res.cloudinary.com",
      pathname: `/${cloud}/**`,
    })),
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86_400,
  },

  serverExternalPackages: ["mongodb"],

  experimental: {
    optimizePackageImports: ["lucide-react"],
    // Admin picture uploads
    serverActions: { bodySizeLimit: "4mb" },
  },

  async redirects() {
    // The footer's "Insights" link pointed at a page that never existed
    return [{ source: "/insights", destination: "/blog", permanent: false }];
  },

  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [{ key: "Cache-Control", value: "no-cache" }],
      },
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Referrer-Policy", value: "same-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
