/**
 * Configuração central da PRIMORDY — edite apenas este arquivo
 * para atualizar número de WhatsApp, redes sociais e textos institucionais.
 */

function somenteDigitos(valor: string | undefined): string {
  return (valor ?? "").replace(/\D/g, "");
}

export const siteConfig = {
  marca: {
    nome: "PRIMORDY",
    assinatura: "Arquivo de Mundos Antigos",
    frase: "Cada descoberta guarda uma história.",
    descricao:
      "Papelaria autoral e colecionáveis inspirados em história natural, paleontologia, mitologia, folclore e mundos antigos.",
  },

  /** Domínio de publicação — usado em SEO, Open Graph e sitemap. */
  dominio: "https://primordy.com.br",

  /**
   * Número do WhatsApp com código do país, somente dígitos (ex.: 5511999999999).
   * Configure via `.env.local` → NEXT_PUBLIC_WHATSAPP_NUMBER.
   * Enquanto não configurado, os botões abrem o WhatsApp com a mensagem pronta,
   * mas sem destinatário pré-selecionado.
   */
  whatsappNumero: somenteDigitos(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),

  instagram: {
    usuario: "primordycolectyon",
    url: "https://www.instagram.com/primordycolectyon/",
  },

  /**
   * Faixas de orçamento exibidas no formulário "Monte seu arquivo".
   * Configuráveis pela marca — enquanto estiver vazio, o campo é ocultado
   * e a mensagem registra "Orçamento: A combinar."
   * Ex.: ["Até R$ 150", "R$ 150 a R$ 300", "Acima de R$ 300"]
   */
  faixasDeOrcamento: [] as string[],

  navegacao: [
    { rotulo: "Início", href: "#inicio" },
    { rotulo: "Coleções", href: "#colecoes" },
    { rotulo: "Monte seu kit", href: "#monte-seu-kit" },
    { rotulo: "Sobre a PRIMORDY", href: "#sobre" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
