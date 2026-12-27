import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  IBM_Plex_Mono,
  Inter,
  Source_Sans_3,
} from "next/font/google";
import { siteConfig } from "@/config/site.config";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { RastreamentoWhats } from "@/components/layout/RastreamentoWhats";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { cn } from "@/lib/utils";


/* ── Tipografia institucional (self-hosted via next/font) ────────────── */

/** Títulos, chamadas e elementos editoriais. */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

/** Textos, descrições e botões. */
const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

/** Tipografia secundária do convite de pré-lançamento. */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-google-inter",
  display: "swap",
});

/** Códigos de produto, etiquetas e metadados de arquivo. */
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

/* ── SEO ─────────────────────────────────────────────────────────────── */

const titulo = `${siteConfig.marca.nome} — ${siteConfig.marca.assinatura}`;
const descricao =
  "Arquivo digital de papelaria autoral e colecionáveis inspirados em paleontologia, mitologia, folclore e mundos antigos. Cada descoberta guarda uma história. Pedidos e orçamentos pelo WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.dominio),
  title: {
    default: titulo,
    template: `%s · ${siteConfig.marca.nome}`,
  },
  description: descricao,
  keywords: [
    "papelaria autoral",
    "colecionáveis",
    "paleontologia",
    "fósseis",
    "mitologia",
    "folclore",
    "civilizações antigas",
    "kits de papelaria",
    "PRIMORDY",
  ],
  authors: [{ name: siteConfig.marca.nome }],
  creator: siteConfig.marca.nome,
  // Atenção: NUNCA colocar `alternates.canonical` aqui — páginas que não o
  // redefinem herdariam "/"/home. Canonical é definido página a página
  // (home em page.tsx; /kits/[slug] e /em-breve nos seus segmentos).
  openGraph: {
    type: "website",
    url: siteConfig.dominio,
    siteName: siteConfig.marca.nome,
    locale: "pt_BR",
    title: titulo,
    description: descricao,
    // PNG estático com URL limpa (sem ?hash) — máxima compatibilidade com
    // crawlers mais antigos (WhatsApp). Mantido em sincronia com
    // app/opengraph-image.tsx via `node scripts/atualizar-og.mjs`.
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "PRIMORDY — Arquivo de Mundos Antigos. Papelaria autoral e colecionáveis inspirados em mundos antigos.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: titulo,
    description: descricao,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F2E8D0",
};

/* ── Dados estruturados ──────────────────────────────────────────────── */

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: siteConfig.marca.nome,
      description: siteConfig.marca.descricao,
      url: siteConfig.dominio,
      sameAs: [siteConfig.instagram.url],
      slogan: siteConfig.marca.frase,
      logo: `${siteConfig.dominio}/apple-icon`,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        availableLanguage: "Portuguese",
      },
    },
    {
      "@type": "WebSite",
      name: `${siteConfig.marca.nome} — ${siteConfig.marca.assinatura}`,
      url: siteConfig.dominio,
      inLanguage: "pt-BR",
      publisher: { "@type": "Organization", name: siteConfig.marca.nome },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={cn(
        "h-full antialiased",
        cormorant.variable,
        sourceSans.variable,
        inter.variable,
        plexMono.variable,
        "font-sans",
      )}
    >
      <TooltipProvider delay={200}>
        <body className="flex min-h-full flex-col">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-sm focus:bg-ancestral focus:px-4 focus:py-2 focus:text-sm focus:text-pergaminho"
        >
          Pular para o conteúdo
        </a>
        {children}
        <RastreamentoWhats />
        <Toaster position="bottom-center" />
        <Analytics />
        </body>
      </TooltipProvider>
    </html>
  );
}
