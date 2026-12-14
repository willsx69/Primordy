import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Hero } from "@/components/sections/Hero";
import { CatalogoColecoes } from "@/components/catalog/CatalogoColecoes";
import { MonteSeuKit } from "@/components/kitbuilder/MonteSeuKit";
import { FaqArquivo } from "@/components/sections/FaqArquivo";
import { SobrePRIMORDY } from "@/components/sections/SobrePRIMORDY";

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo" className="flex-1">
        <Hero />
        <CatalogoColecoes />
        <MonteSeuKit />
        <FaqArquivo />
        <SobrePRIMORDY />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
