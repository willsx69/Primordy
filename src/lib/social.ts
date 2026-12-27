import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { abs } from "@/lib/url";

/**
 * Metadados sociais (Open Graph + X) definidos por página — preenchidos
 * explicitamente para não depender das regras de merge do Metadata API,
 * que no kit page deixavam twitter:title/og:description genéricos.
 */
export function social({
  title,
  description,
  url,
  image,
  imageAlt,
  type = "website",
}: {
  title: string;
  description: string;
  url: string;
  image: string;
  imageAlt: string;
  type?: "website" | "article";
}): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type,
      url: abs(url),
      title,
      description,
      siteName: siteConfig.marca.nome,
      locale: "pt_BR",
      images: [{ url: abs(image), width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: abs(image), width: 1200, height: 630, alt: imageAlt }],
    },
  };
}
