import type { MetadataRoute } from "next";
import { BLOGS } from "@/data/blogs";
import { SITE_URL } from "@/lib/constants/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/destinations/",
    "/services/",
    "/testimonials/",
    "/about/",
    "/contact/",
    "/guides/",
    "/privacy-policy/",
    "/terms/",
  ];

  const guideRoutes = BLOGS.map((article) => `/guides/${article.slug}/`);

  return [...staticRoutes, ...guideRoutes].map((route) => ({
    url: `${SITE_URL}${route || "/"}`,
    changeFrequency: route === "" || route === "/services/" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/guides/") ? 0.7 : 0.8,
  }));
}
