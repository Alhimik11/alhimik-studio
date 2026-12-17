import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { SERVICE_CATALOG } from "@/lib/content/serviceCatalog";
import { CASE_CATALOG } from "@/lib/content/caseCatalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority,
  });

  const caseSlugs = Array.from(new Set(CASE_CATALOG.map((item) => item.slug)));

  return [
    page("/", 1),
    page("/services", 0.9),
    page("/portfolio", 0.9),
    page("/about", 0.6),
    page("/contact", 0.7),
    ...SERVICE_CATALOG.map((service) => page(`/services/${service.slug}`, 0.8)),
    ...caseSlugs.map((slug) => page(`/cases/${slug}`, 0.7)),
  ];
}
