import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";

/**
 * sitemap é um Route Handler já cacheado por padrão pelo Next.
 * Sem valores de tempo para permanecer estático sob Cache Components.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.dominio,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
