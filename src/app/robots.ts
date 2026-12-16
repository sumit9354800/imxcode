import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/", "/dev/", "/offline"],
    },
    sitemap: "https://www.imxcode.in/sitemap.xml",
  };
}
