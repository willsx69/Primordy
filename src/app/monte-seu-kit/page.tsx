import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { MonteSeuKit } from "@/components/kitbuilder/MonteSeuKit";
export const metadata: Metadata = {
  title: "Monte seu kit",
  description:
    "Assistente em três passos para montar seu kit personalizado da PRIMORDY: escolha o tema, selecione os itens e receba a ficha pronta para solicitar o orçamento pelo WhatsApp.",
  alternates: { canonical: "/monte-seu-kit" },
  openGraph: {
    title: "Monte seu kit · PRIMORDY",
    description:
      "Escolha o tema, selecione os itens e receba seu orçamento pelo WhatsApp.",
    url: "/monte-seu-kit",
  },
};

export default function MonteSeuKitPage() {
  return (
    <>
      <Header />
      {/* Abertura — respiro sob o header fixo de 68px (68 + 48 = 116),
          mesmo padrão de /catalogo; sem isso o título fica cortado. */}
      <main id="conteudo" className="flex-1 pt-[116px]">
        <MonteSeuKit />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
