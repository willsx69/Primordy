import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";
import { todosKits } from "@/data/catalog";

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
    {
      url: `${siteConfig.dominio}/catalogo`,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${siteConfig.dominio}/monte-seu-kit`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...todosKits.map((kit) => ({
      url: `${siteConfig.dominio}/kits/${kit.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
