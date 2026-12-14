# PRIMORDY — Arquivo de Mundos Antigos

Site institucional + catálogo digital da **PRIMORDY**, papelaria autoral e
colecionáveis inspirados em história natural, paleontologia, mitologia, folclore
e mundos antigos. A conversão é feita exclusivamente pelo **WhatsApp** — não há
carrinho, checkout ou pagamentos.

> "Cada descoberta guarda uma história."

## Stack

- **Next.js 16** (App Router, Turbopack, Cache Components)
- **React 19** + **TypeScript** (strict)
- **Tailwind CSS v4** (tokens no `globals.css` via `@theme` → variáveis CSS)
- **shadcn/ui** (Base UI) — componentes integrados **com a paleta da marca**
  via ponte de tokens em `globals.css` (`--background: Pergaminho`,
  `--primary: Terracota` etc.):
  - **Tabs** → filtro de tema no catálogo (derivado de `kit.temas`)
  - **Accordion** → seção FAQ ("Dúvidas do arquivo")
  - **Tooltip** → códigos de catalogação (Kit 001, disponibilidade)
  - **Carousel** → galeria de fotos no modal (ativa quando o kit tem ≥2 fotos)
  - **Sonner (Toaster)** → feedback após gerar a ficha do formulário
- **Lucide React** (ícones utilitários) + **Motion** (microinterações discretas,
  com respeito a `prefers-reduced-motion`)
- Fontes self-hosted via `next/font`: **Cormorant Garamond** (títulos),
  **Source Sans 3** (texto) e **IBM Plex Mono** (códigos de arquivo)

## Rodando

```bash
npm install
cp .env.example .env.local   # configure o número
npm run dev                  # http://localhost:3000
```

## O que a marca precisa configurar

| Item | Onde | Observação |
| --- | --- | --- |
| **Número do WhatsApp** | `.env.local` → `NEXT_PUBLIC_WHATSAPP_NUMBER` | Somente dígitos com DDI, ex.: `5511999999999`. Enquanto vazio, os botões abrem o WhatsApp com a mensagem pronta, sem destinatário. |
| **Instagram** | `src/config/site.config.ts` | Usuário e URL. |
| **Domínio** | `src/config/site.config.ts` | Usado em SEO/OG/sitemap. |
| **Catálogo (kits)** | `src/data/catalog.ts` | Nome, código, descrição, conceito — edite sem tocar em componentes. |
| **Fotos reais (4:5)** | `public/kits/...` + campo `imagens` | Quando cadastradas (`{ src, alt }` WebP/AVIF), substituem automaticamente as pranchas ilustrativas no card, no modal e na galeria. |
| **Composição, preço, status** | Campos `composicao`, `preco`, `status` do kit | **Enquanto vazios, os campos ficam ocultos** — nada é inventado. Status padrão: `sob_consulta` ("Sob consulta"). |
| **Faixas de orçamento** | `site.config.ts` → `faixasDeOrcamento` | Lista vazia oculta o campo; a mensagem registra "Orçamento: A combinar." |
| **Logotipo oficial** | Trocar `<Logo/>` (`src/components/ui/Logo.tsx`) por `next/image` | Manter proporções originais. |
| **Imagem Open Graph** | `src/app/opengraph-image.jpg` (1200×630) | Recomendado antes do lançamento. |

## Arquitetura

```
src/
├── app/                    # layout (fontes, SEO, JSON-LD), page, sitemap, robots, icon
├── config/site.config.ts   # dados institucionais centralizados
├── data/
│   ├── catalog.ts          # coleções + kits (fonte única do catálogo)
│   └── formulario.ts       # opções do "Monte seu arquivo"
├── types/catalog.ts        # Kit, Colecao, StatusKit, pranchas
├── lib/
│   ├── whatsapp.ts         # ⚠️ ÚNICO lugar que monta links/mensagens de WhatsApp
│   └── utils.ts
└── components/
    ├── ui/                 # Container, Botao, Reveal, Eyebrow, SectionHeading,
    │                       # StatusBadge, Prancha (gravuras SVG), Logo, ícones
    ├── layout/             # Header (menu mobile), Footer, FloatingWhatsApp (52px)
    ├── sections/           # Hero, SobrePRIMORDY, FaqArquivo (Accordion)
    ├── catalog/            # CatalogoColecoes (filtro Tabs), KitCard, KitModal (Carousel), KitVisual
    └── kitbuilder/         # MonteSeuKit (validação + toast) + FichaResumo (ficha dinâmica)
```

### Editando o conteúdo

- **Catálogo/coleções/temas dos kits**: `src/data/catalog.ts`
  (o filtro do catálogo é gerado a partir de `kit.temas`)
- **FAQ**: `src/components/sections/FaqArquivo.tsx` → array `perguntas`
  (peça à marca para revisar as respostas antes do lançamento)
- **Opções do formulário**: `src/data/formulario.ts`

### Mensagens de WhatsApp (templates prontos)

- Card: `Olá! Gostaria de saber a disponibilidade do kit {nome} ({col} · Kit {código}).`
- Modal: solicitação do kit com identificação de arquivo.
- Formulário: ficha completa (nome, tema, tipo, itens, quantidade, cores,
  observações), omitindo opcionais vazios, com rodapé `(Enviado pelo site PRIMORDY)`.

## Qualidade

- `npm run build` — saída 100% estática (prerender)
- `npx eslint .` e `npx tsc --noEmit` — limpos
- Testes verificados em Chromium: navegação âncora, hambúrguer, modal
  (foco preso, ESC, fullscreen mobile), validação do formulário, popup do
  WhatsApp com mensagem codificada, alvos de toque ≥ 44px, grid 4/2/1,
  `prefers-reduced-motion`, zero erros de console.
