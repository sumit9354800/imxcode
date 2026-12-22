
import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { teamMembers } from "@/data/team";
import { ensureContent } from "@/lib/content/server";
import { absoluteUrl, SITE_URL } from "@/lib/seo";
import { getProjects } from "@/lib/db/queries";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await ensureContent();
  const baseUrl = SITE_URL;

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/work`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/industries`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/team`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/pricing`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/resources`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const serviceSlugs = [
    "website-development",
    "web-application-development",
    "ecommerce-development",
    "custom-admin-panels",
    "ui-ux-design",
    "landing-page-design",
    "branding",
    "graphic-design",
    "seo",
    "video-editing",
    "motion-graphics",
    "website-maintenance",
  ];

  const servicePages: MetadataRoute.Sitemap = serviceSlugs.map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogPages: MetadataRoute.Sitemap = blogPosts
    .filter((post) => post.published)
    .map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  const projectPages: MetadataRoute.Sitemap = (await getProjects()).map((project) => ({
    url: `${baseUrl}/work/${project.id}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    ...(project.image && { images: [absoluteUrl(project.image).replace(/&/g, "&amp;")] }),
  }));

  const teamPages: MetadataRoute.Sitemap = teamMembers.map((member) => ({
    url: `${baseUrl}/team/${member.id}`,
    changeFrequency: "yearly" as const,
    priority: 0.4,
  }));

  return [...staticPages, ...servicePages, ...blogPages, ...projectPages, ...teamPages];
}
