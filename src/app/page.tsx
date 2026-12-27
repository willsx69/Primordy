import { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Hero } from "@/components/sections/Hero";
import { CatalogoColecoes } from "@/components/catalog/CatalogoColecoes";
import { MonteSeuKit } from "@/components/kitbuilder/MonteSeuKit";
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
        {/* useSearchParams exige borda de Suspense em rotas estáticas */}
        <Suspense fallback={null}>
          <CatalogoColecoes />
        </Suspense>
        <Suspense fallback={null}>
          <MonteSeuKit />
        </Suspense>
        <FaqArquivo />
        <ProvaSocial />
        <SobrePRIMORDY />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
