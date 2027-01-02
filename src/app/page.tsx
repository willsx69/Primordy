import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Hero } from "@/components/sections/Hero";
import { DestaquesKits } from "@/components/sections/DestaquesKits";
import { DestaquesServicos } from "@/components/sections/DestaquesServicos";
import { FaixaMonteSeuKit } from "@/components/sections/FaixaMonteSeuKit";
import { FaqArquivo } from "@/components/sections/FaqArquivo";
import { SobrePRIMORDY } from "@/components/sections/SobrePRIMORDY";
import { ProvaSocial } from "@/components/sections/ProvaSocial";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo" className="flex-1">
        <Hero />
        <DestaquesKits />
        <DestaquesServicos />
        <FaixaMonteSeuKit />
        <FaqArquivo />
        <ProvaSocial />
        <SobrePRIMORDY />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
