import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Container } from "@/components/ui/Container";
import { AbasCatalogo } from "@/components/catalog/AbasCatalogo";
import { CatalogoKits } from "@/components/catalog/CatalogoKits";
import { ServicosCatalogo } from "@/components/catalog/ServicosCatalogo";
import { servicos } from "@/data/servicos";
import { totalKits, todosKits } from "@/data/catalog";
import { formatarPreco } from "@/lib/precio";

/** Menor preço cadastrado — usado na descrição SEO ("a partir de"). */
const menorPreco = Math.min(
  ...todosKits
    .map((k) => k.precoAPartirDe)
    .filter((p): p is number => typeof p === "number"),
);

export const metadata: Metadata = {
  title: "Catálogo",
  description:
    `Todos os ${totalKits} kits da PRIMORDY, a partir de ${formatarPreco(menorPreco)}, ` +
    "além de agendas, kits personalizados, fotos Polaroid, calendários " +
    "e adesivos — com preços. Pedidos pelo WhatsApp.",
  alternates: { canonical: "/catalogo" },
  openGraph: {
    title: "Catálogo · PRIMORDY",
    description:
      `Kits e serviços da PRIMORDY com preços: ${totalKits} kits a partir de ${formatarPreco(menorPreco)} e tabela de serviços de papelaria.`,
    url: "/catalogo",
  },
};

export default function Catalogo() {
  return (
    <>
      <Header />
      <main id="conteudo" className="flex-1">
        {/* Abertura — 48px de respiro sob o header fixo de 68px (68 + 48 = 116) */}
        <div className="pt-[116px]">
          <Container tamanho="ampla">
            <h1 className="font-display text-[clamp(42px,6vw,60px)] leading-[1.08] text-ancestral">
              Catálogo
            </h1>
            <p className="mt-2.5 max-w-[560px] text-[18px] text-mineral/85">
              Todos os kits e serviços da Primordy, com preços.
            </p>
          </Container>
        </div>

        {/* Seletor em abas — troca o conteúdo sem rolar; os dois painéis
            permanecem no HTML gerado (SEO). */}
        <AbasCatalogo
          totalKits={todosKits.length}
          totalServicos={servicos.length}
          painelKits={
            <CatalogoKits />
          }
          painelServicos={<ServicosCatalogo lista={servicos} />}
        />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
