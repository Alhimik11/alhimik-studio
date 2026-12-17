import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Поисковые и ИИ-боты (YandexBot, Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot)
// пускаются: от них зависит, попадёт ли студия в ответы Алисы AI, ChatGPT и других ассистентов.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
