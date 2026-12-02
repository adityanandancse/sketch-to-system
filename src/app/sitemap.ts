import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Required so the route is prerendered under `output: "export"`.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${site.url}/`,
      lastModified: site.lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
