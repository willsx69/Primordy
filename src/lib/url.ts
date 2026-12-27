import { siteConfig } from "@/config/site.config";

/**
 * URLs absolutas centralizadas — toda referência externa a rotas do site
 * passa por aqui, mantendo consistência entre canonical, Open Graph,
 * sitemap e JSON-LD quando o domínio de publicação mudar.
 */
export function abs(caminho: string): string {
  return caminho.startsWith("http")
    ? caminho
    : `${siteConfig.dominio}${caminho.startsWith("/") ? caminho : `/${caminho}`}`;
}
