import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Required so the route is prerendered under `output: "export"`.
export const dynamic = "force-static";

// Search and AI crawlers explicitly welcomed (training + live retrieval).
const allowedBots = [
  "Googlebot",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Google-Extended",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: allowedBots, allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
