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

  /**
   * Domínio de publicação — usado em SEO, Open Graph e sitemap.
   * TODO(mudança de domínio): quando primordy.com.br estiver apontando para a
   * Vercel (nameservers ns1/ns2.vercel-dns.com no registro.br), trocar para
   * "https://primordy.com.br". Enquanto o DNS não for atualizado, o domínio
   * próprio serve outro app e os metadados devem refletir a URL real.
   */
  dominio: "https://primordy.vercel.app",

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

  /** E-mail de atendimento — exibido no rodapé com link mailto. */
  email: "primordycollectyon@gmail.com",

  /**
   * Faixas de orçamento exibidas no formulário "Monte seu arquivo".
   * Configuráveis pela marca — enquanto estiver vazio, o campo é ocultado
   * e a mensagem registra "Orçamento: A combinar."
   * Ex.: ["Até R$ 150", "R$ 150 a R$ 300", "Acima de R$ 300"]
   */
  faixasDeOrcamento: [] as string[],

  /**
   * Informações comerciais por kit — fonte única, exibidas no modal e nas
   * páginas /kits/[slug]. REGRAS DA MARCA: nada aqui é inventado. Campos
   * vazios aparecem como "A confirmar no atendimento".
   * Preencher quando a marca confirmar os dados reais.
   */
  comercial: {
    /** Prazo médio de produção, ex.: "15 a 20 dias úteis após confirmação". */
    prazoProducao: "",
    /** Como o produto chega ao cliente, ex.: "Envio para todo o Brasil". */
    entrega: "",
    /** Formas de pagamento aceitas no atendimento, ex.: "Pix, cartão...". */
    formasPagamento: "",
    /** O que pode ser personalizado num kit, ex.: "cores, itens, dedicatórias". */
    personalizacao: "",
    /** Cidade/UF de origem da produção (transparência + confiança). */
    cidadeOrigem: "",
  },

  /**
   * Depoimentos reais de clientes — exibidos na seção de prova social
   * somente quando cadastrados. Nunca preencher com texto inventado.
   */
  depoimentos: [] as Array<{
    texto: string;
    autoria: string;
    /** Kit ou coleção citada (opcional). */
    referencia?: string;
  }>,

  navegacao: [
    { rotulo: "Início", href: "/" },
    { rotulo: "Catálogo", href: "/catalogo" },
    { rotulo: "Monte seu kit", href: "/monte-seu-kit" },
    { rotulo: "Dúvidas", href: "/#faq" },
    { rotulo: "Sobre", href: "/#sobre" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
