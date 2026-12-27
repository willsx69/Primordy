import type { Metadata } from "next";
import { ConviteEmBreve } from "@/components/sections/ConviteEmBreve";
import { siteConfig } from "@/config/site.config";
import { social } from "@/lib/social";

const descricaoConvite =
  "Uma nova descoberta está chegando. Contagem regressiva para 24 de dezembro de 2026 — a abertura de um novo arquivo de mundos antigos.";

export const metadata: Metadata = {
  title: "Em breve — O tempo revela novos mundos",
  description:
    "Convite de pré-lançamento da PRIMORDY. Contagem regressiva para 24 de dezembro de 2026: a abertura de um novo arquivo de descobertas.",
  robots: {
    // Índice off durante o pré-lançamento; redes sociais seguem o card.
    index: false,
    follow: true,
  },
  alternates: { canonical: "/em-breve" },
  ...social({
    title: `${siteConfig.marca.nome} — Em breve`,
    description: descricaoConvite,
    url: "/em-breve",
    image: "/opengraph-image.jpg",
    imageAlt: `Convite de pré-lançamento ${siteConfig.marca.nome}`,
  }),
};

export default function EmBreve() {
  return <ConviteEmBreve />;
}
