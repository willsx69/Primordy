import type { Colecao, Kit } from "@/types/catalog";

/**
 * Catálogo digital da PRIMORDY — fonte única de verdade do conteúdo.
 *
 * Regras de cadastro (não inventar dados da marca):
 * - `precoAPartirDe` ausente/null -> o cartão exibe "Sob consulta".
 * - `preco` ausente  -> o campo é ocultado no card/modal.
 * - `composicao` vazia -> o campo é ocultado no modal.
 * - `status` ausente -> tratado como "Sob consulta".
 * - `imagens` vazia  -> o card exibe a prancha ilustrativa (`motivo`).
 *
 * Para cadastrar uma nova coleção, basta acrescentar um objeto `Colecao`
 * a este array — os componentes de catálogo se adaptam sozinhos.
 */
export const colecoes: Colecao[] = [
  {
    codigo: "COL. 01",
    titulo: "Arquivos do Mundo Esquecido",
    subtitulo: "A primeira escavação.",
    descricao:
      "Dez kits de papelaria e objetos colecionáveis dedicados às eras antigas, às criaturas do imaginário e às civilizações que o tempo quase apagou.",
    kits: [
      {
        codigo: "001",
        slug: "estratos-do-tempo",
        colecao: "Col. 01",
        nome: "Estratos do Tempo",
        descricao:
          "As camadas da Terra traduzidas em papel: tempo profundo em cada folha.",
        conceito:
          "Estratos do Tempo percorre a leitura das eras geológicas — do Precambriano ao presente — como quem folheia um corte de rocha. Cada peça do kit registra uma camada da história física do planeta.",
        status: "sob_consulta",
        precoAPartirDe: 79.9,
        destaque: true,
        motivo: "estratos",
        imagens: [
          {
            src: "/img/Kit_01_Estratos_do_Tempo.webp",
            alt: "Arte do kit Estratos do Tempo — camadas geológicas em papelaria de arquivo",
          },
        ],
        temas: ["Fósseis e paleontologia"],
        legenda: "Estratigrafia",
      },
      {
        codigo: "002",
        slug: "o-imperio-dos-gigantes",
        colecao: "Col. 01",
        nome: "O Império dos Gigantes",
        descricao:
          "Uma homenagem em papel aos grandes répteis que governaram o Mesozoico.",
        conceito:
          "O Império dos Gigantes é dedicado aos saurópodes e aos demais colossos do Mesozoico: ossadas, pegadas e proporções que desafiam a imaginação, reunidas num arquivo de papel.",
        status: "sob_consulta",
        precoAPartirDe: 79.9,
        motivo: "dente",
        imagens: [
          {
            src: "/img/Kit_02_O_Imperio_dos_Gigantes.webp",
            alt: "Arte do kit O Império dos Gigantes — saurópodes do Mesozoico",
          },
        ],
        temas: ["Fósseis e paleontologia"],
        legenda: "Megafauna do Mesozoico",
      },
      {
        codigo: "003",
        slug: "antes-do-brasil-existir",
        colecao: "Col. 01",
        nome: "Antes do Brasil Existir",
        descricao:
          "Fósseis e paisagens de um território muito mais antigo que o seu nome.",
        conceito:
          "Muito antes de existir como ideia, o território brasileiro já guardava vida em suas rochas. Este arquivo reúne fauna fóssil nacional, vegetação ancestral e a memória geológica do país profundo.",
        status: "sob_consulta",
        precoAPartirDe: 79.9,
        motivo: "petroglifo",
        imagens: [
          {
            src: "/img/Kit_03_Antes_do_Brasil_Existir.webp",
            alt: "Arte do kit Antes do Brasil Existir — pré-história brasileira",
          },
        ],
        temas: ["Fósseis e paleontologia","Folclore"],
        legenda: "Pré-história brasileira",
      },
      {
        codigo: "004",
        slug: "abismo-primordial",
        colecao: "Col. 01",
        nome: "Abismo Primordial",
        descricao:
          "O mergulho nas origens marinhas: criaturas das fossas sem luz.",
        conceito:
          "Abismo Primordial descende aos mares antigos onde a vida ganhou forma — do plâncton primordial aos organismos abissais — em papéis de tons profundos e fichas de espécies extintas.",
        status: "sob_consulta",
        precoAPartirDe: 79.9,
        destaque: true,
        motivo: "trilobita",
        imagens: [
          {
            src: "/img/Kit_04_Abismo_Primordial.webp",
            alt: "Arte do kit Abismo Primordial — criaturas das fossas marinhas antigas",
          },
        ],
        temas: ["Fósseis e paleontologia"],
        legenda: "Vida marinha ancestral",
      },
      {
        codigo: "005",
        slug: "herbario-das-eras-perdidas",
        colecao: "Col. 01",
        nome: "Herbário das Eras Perdidas",
        descricao:
          "Um herbário imaginário com a botânica das eras que não voltaram.",
        conceito:
          "O Herbário das Eras Perdidas prensa folhas, samambaias gigantes e flores antigas como um botânico do passado: fichas ilustradas, papéis decorativos e a delicadeza da flora fóssil.",
        status: "sob_consulta",
        precoAPartirDe: 79.9,
        motivo: "samambaia",
        imagens: [
          {
            src: "/img/Kit_05_Herbario_das_Eras_Perdidas.webp",
            alt: "Arte do kit Herbário das Eras Perdidas — paleobotânica em papel",
          },
        ],
        temas: ["Fósseis e paleontologia"],
        legenda: "Paleobotânica",
      },
      {
        codigo: "006",
        slug: "draconis-anatomia-do-mito",
        colecao: "Col. 01",
        nome: "Draconis: Anatomia do Mito",
        descricao:
          "Dragões dissecados pela lente da história natural.",
        conceito:
          "E se os dragões fossem catalogados como espécies reais? Draconis trata o mito com rigor de museu: fichas anatômicas, asas membranosas e a ictiologia imaginária das criaturas aladas.",
        status: "sob_consulta",
        precoAPartirDe: 79.9,
        destaque: true,
        motivo: "cranio",
        imagens: [
          {
            src: "/img/Kit_06_Draconis_Anatomia_do_Mito.webp",
            alt: "Arte do kit Draconis: Anatomia do Mito — dragões catalogados como espécie",
          },
        ],
        temas: ["Mitologia","Fantasia"],
        legenda: "Dracologia",
      },
      {
        codigo: "007",
        slug: "bestiae-antiquae",
        colecao: "Col. 01",
        nome: "Bestiae Antiquae: Criaturas da Antiguidade",
        descricao:
          "O bestiário greco-romano reescrito em fichas de arquivamento.",
        conceito:
          "Bestiae Antiquae reúne as criaturas que habitaram mapas, templos e epopeias da Antiguidade — hidras, quimeras e serpentes marinhas — num arquivo de bestiário clássico.",
        status: "sob_consulta",
        precoAPartirDe: 79.9,
        motivo: "serpente",
        imagens: [
          {
            src: "/img/Kit_07_Bestiae_Antiquae.webp",
            alt: "Arte do kit Bestiae Antiquae — bestiário greco-romano",
          },
        ],
        temas: ["Mitologia","Fantasia"],
        legenda: "Bestiário antigo",
      },
      {
        codigo: "008",
        slug: "o-livro-dos-mortos",
        colecao: "Col. 01",
        nome: "O Livro dos Mortos: Guardiões do Além",
        descricao:
          "Hieróglifos, pesagens de coração e a travessia egípcia da alma.",
        conceito:
          "Inspirado nos textos funerários do Egito antigo, este arquivo acompanha a jornada da alma: guardiões, sinais sagrados e a poética da preservação eterna em papelaria de tom papiráceo.",
        status: "sob_consulta",
        precoAPartirDe: 79.9,
        motivo: "ankh",
        imagens: [
          {
            src: "/img/Kit_08_O_Livro_dos_Mortos.webp",
            alt: "Arte do kit O Livro dos Mortos — escatologia egípcia",
          },
        ],
        temas: ["Mitologia","Civilizações antigas"],
        legenda: "Escatologia egípcia",
      },
      {
        codigo: "009",
        slug: "codex-medievalis",
        colecao: "Col. 01",
        nome: "Codex Medievalis: Crônicas de um Reino Esquecido",
        descricao:
          "O ofício dos scriptoria: letras capitulares e crônicas à luz de vela.",
        conceito:
          "Codex Medievalis reencanta o manuscrito medieval: iniciais iluminadas, pergaminho de cor e as crônicas de um reino que só sobreviveu em tinta — traduzidas para papelaria colecionável.",
        status: "sob_consulta",
        precoAPartirDe: 79.9,
        motivo: "scriptorium",
        imagens: [
          {
            src: "/img/Kit_09_Codex_Medievalis.webp",
            alt: "Arte do kit Codex Medievalis — manuscrito medieval",
          },
        ],
        temas: ["Civilizações antigas","Fantasia"],
        legenda: "Codicologia",
      },
      {
        codigo: "010",
        slug: "yokai",
        colecao: "Col. 01",
        nome: "Yōkai: O Arquivo das Criaturas Invisíveis",
        descricao:
          "Espíritos e metamorfoses do folclore japonês, devidamente catalogados.",
        conceito:
          "Yōkai é o registro de um museu invisível: espíritos domésticos, sombras gentis e criaturas metamorfas do folclore japonês, arquivadas com a paciência de quem cataloga o que não se vê.",
        status: "sob_consulta",
        precoAPartirDe: 79.9,
        motivo: "torii",
        imagens: [
          {
            src: "/img/Kit_10_Yokai.webp",
            alt: "Arte do kit Yōkai — criaturas do folclore japonês",
          },
        ],
        temas: ["Folclore","Fantasia"],
        legenda: "Folclore japonês",
      },
    ],
  },
];

/** Kit em destaque do Hero (001 — Estratos do Tempo). */
export const kitDestaque = colecoes[0]?.kits[0];
export const colecaoAtual = colecoes[0];

/** Total de kits catalogados em todas as coleções (usado na seção institucional). */
export const totalKits = colecoes.reduce((soma, c) => soma + c.kits.length, 0);

/** Lista achatada de todos os kits — alimenta rotas, sitemap e links. */
export const todosKits: Kit[] = colecoes.flatMap((c) => c.kits);

/** Busca um kit pelo slug de URL. */
export function kitPorSlug(slug: string): Kit | undefined {
  return todosKits.find((k) => k.slug === slug);
}

/** Busca a coleção de origem de um kit pelo slug. */
export function colecaoDoKit(slug: string) {
  return colecoes.find((c) => c.kits.some((k) => k.slug === slug));
}
