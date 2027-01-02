import Image from "next/image";
import { Botao } from "@/components/ui/Botao";
import { WhatsAppIcon } from "@/components/ui/icons";
import type { Servico } from "@/data/servicos";
import { formatarFaixaPreco } from "@/lib/precio";
import { montarLinkWhatsApp, mensagemPedirServico } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

interface CartaoServicoProps {
  servico: Servico;
  /** Primeira fileira da vitrine → carregar antes. */
  prioridade?: boolean;
  /** Classe de fundo liso da paleta quando a foto ainda não existe. */
  fundo?: string;
}

/**
 * Cartão de serviço — nome, descrição, faixas de preço em lista com
 * pontilhado e CTA. O serviço "kits" conduz ao assistente Monte seu kit;
 * os demais abrem o WhatsApp com o nome do serviço na mensagem.
 */
export function CartaoServico({ servico, prioridade, fundo }: CartaoServicoProps) {
  const umPreco = servico.precos.length === 1;
  const whats = montarLinkWhatsApp(mensagemPedirServico(servico.nome));
  const ehKits = servico.id === "kits";

  return (
    <article className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-pedra/40 bg-[#fffdf7]">
      {servico.imagem ? (
        <div className="relative aspect-[1.62/1] overflow-hidden bg-osso">
          <Image
            src={servico.imagem.src}
            alt={servico.imagem.alt}
            fill
            priority={prioridade}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
            className="object-cover"
          />
        </div>
      ) : (
        /* Sem foto cadastrada — fundo liso da paleta, sem rótulo sobreposto. */
        <div
          aria-hidden="true"
          className={cn("aspect-[1.62/1] w-full bg-osso", fundo)}
        />
      )}

      <div className="flex flex-1 flex-col px-4 pb-4 pt-3 sm:px-5 sm:pb-5">
        <h3 className="font-display text-[24px] leading-[1.08] text-ancestral sm:text-[26px]">
          {servico.nome}
        </h3>
        <p className="mt-1.5 text-[16px] leading-[1.4] text-mineral/85">
          {servico.descricao}
        </p>

        {servico.precos.length > 0 && (
          <dl className="mb-1 mt-auto pt-3">
            {servico.precos.map((faixa) => (
              <div
                key={faixa.rotulo}
                className="flex items-baseline justify-between gap-3 border-b border-dashed border-pedra/35 py-1.5"
              >
                <dt className="text-[16px] text-mineral/85">{faixa.rotulo}</dt>
                <dd
                  className={cn(
                    "whitespace-nowrap font-semibold text-terracota",
                    umPreco ? "text-[25px]" : "text-[18px]",
                  )}
                >
                  {formatarFaixaPreco(faixa.valor, faixa.ate)}
                  {faixa.sufixo ? ` ${faixa.sufixo}` : ""}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {servico.observacao && (
          <p className="mt-2 text-[15px] leading-[1.4] text-pedra">
            {servico.observacao}
          </p>
        )}

        {ehKits ? (
          <Botao
            href="/monte-seu-kit"
            variante="primario"
            larguraTotal
            className="mt-3"
          >
            Criar meu kit
          </Botao>
        ) : (
          <Botao
            href={whats}
            target="_blank"
            rel="noopener noreferrer"
            data-whats-cta={`servico-${servico.id}`}
            aria-label={`Pedir ${servico.nome} no WhatsApp`}
            variante="primario"
            larguraTotal
            className="mt-3"
          >
            <WhatsAppIcon className="size-[18px] shrink-0" aria-hidden="true" />
            Pedir no WhatsApp
          </Botao>
        )}
      </div>
    </article>
  );
}
