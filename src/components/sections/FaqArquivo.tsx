"use client";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { siteConfig } from "@/config/site.config";
import { montarLinkWhatsApp, mensagemContatoGeral } from "@/lib/whatsapp";

/**
 * Dúvidas do arquivo — respostas limitadas a fatos institucionais
 * confirmados (atendimento via WhatsApp, consulta de disponibilidade,
 * produção autoral). Nada de prazos ou políticas inventadas.
 */
const perguntas: Array<{ q: string; a: string }> = [
  {
    q: "Como encomendo um kit?",
    a: "O site é uma vitrine do arquivo. Disponibilidade, composição e valores são apresentados no atendimento pelo WhatsApp — os botões “Consultar disponibilidade” e “Solicitar pelo WhatsApp” já abrem a conversa com a mensagem pronta, identificando a ficha do kit.",
  },
  {
    q: "O que significa “Sob consulta”?",
    a: "A PRIMORDY cataloga e produz em pequenos lotes. Por isso, nenhuma peça é exibida como disponível sem a confirmação da marca: o status real de cada ficha é aferido no atendimento, sempre pelo WhatsApp.",
  },
  {
    q: "Posso pedir um kit personalizado?",
    a: "Sim — é o que propõe a seção “Monte seu arquivo”. A ficha preenchida ali vira uma mensagem completa para o atendimento, sem checkout, sem pagamento e sem preços automáticos no site.",
  },
  {
    q: "Vocês entregam no meu endereço?",
    a: "Envio e formas de entrega são combinados diretamente no atendimento pelo WhatsApp, de acordo com a sua localidade e o kit desejado.",
  },
  {
    q: "Haverá novas coleções?",
    a: `Cada coleção é um novo arquivo — e o acervo continua sendo escavado. Lançamentos, bastidores e pranchas inéditas são anunciados no Instagram ${"@"}${siteConfig.instagram.usuario}.`,
  },
];

export function FaqArquivo() {
  const whats = montarLinkWhatsApp(mensagemContatoGeral());

  return (
    <section id="faq" aria-label="Dúvidas sobre o arquivo" className="mt-16 scroll-mt-24 lg:mt-32">
      <Container tamanho="ampla">
        <SectionHeading
          numero="III"
          rotulo="Dúvidas do arquivo"
          titulo={
            <>
              Perguntas frequentes,{" "}
              <span className="italic">respondidas à mão.</span>
            </>
          }
          descricao="Antes de abrir uma gaveta, talvez restem dúvidas. Se algo não estiver aqui, o atendimento responde pelo WhatsApp."
        />

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          <Reveal>
            <Accordion
              className="border-t border-pedra/40"
              multiple={false}
              defaultValue={[perguntas[0]!.q]}
              keepMounted
            >
              {perguntas.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={item.q}
                  className="border-b border-pedra/40"
                >
                  <AccordionTrigger className="items-start gap-4 rounded-none py-5 text-left hover:no-underline aria-expanded:text-terracota **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-ancestral/55">
                    <span className="flex items-baseline gap-4">
                      <span
                        aria-hidden="true"
                        className="catalogo pt-1 text-ambar"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-[21px] leading-snug font-medium text-ancestral sm:text-[23px]">
                        {item.q}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pl-0 text-[15px] leading-relaxed text-mineral/75 sm:pl-12">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>

          {/* Chamada lateral — fichário de apoio */}
          <Reveal delay={0.08}>
            <div className="relative border border-pedra/50 bg-osso/60 p-6">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 border border-pedra/30"
              />
              <p className="catalogo relative text-pedra">Fichário de apoio</p>
              <h3 className="relative mt-2 font-display text-[26px] leading-tight text-ancestral">
                Ficou outra dúvida?
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-mineral/70">
                O atendimento é feito peça a peça, como num balcão de museu.
                Escreva para a PRIMORDY e converse sobre o kit que procura.
              </p>
              <a
                href={whats}
                target="_blank"
                rel="noopener noreferrer"
                data-whats-cta="faq"
                className="relative mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-[3px] bg-fossil px-5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-osso transition-colors hover:bg-[#3c4a30] focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
              >
                Perguntar no WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
