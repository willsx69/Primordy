#!/usr/bin/env node
/**
 * Pipeline de otimização de imagens da PRIMORDY.
 *
 * 1. Os "SVGs" do acervo são na verdade JPEGs embutidos em base64 dentro de
 *    um invólucro <svg> — o next/image não otimiza SVG, então extraímos a
 *    carga raster e reencodamos como WebP (o otimizador do Next ainda gera
 *    AVIF + variações responsivas em cima deles).
 * 2. PNGs grandes são reencodados como WebP q80.
 * 3. Para cada saída em public/img/, é gerado um blurDataURL (~16px) e o
 *    mapa é escrito em src/data/imagens-blur.ts, consumido pelo FotoKit e
 *    pelas imagens diretas do Hero/404 como placeholder="blur".
 *
 * Uso: node scripts/otimizar-imagens.mjs
 */
import { readFile, writeFile, mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const RAIZ = path.resolve(import.meta.dirname, "..");
const PUBLIC = path.join(RAIZ, "public");
const SAIDA = path.join(PUBLIC, "img");
const QUALIDADE = 80;

const kb = (bytes) => (bytes / 1024).toFixed(0);

/** Extrai o payload base64 do <image> embutido num SVG (carga única). */
function extrairBase64(svg) {
  const m = svg.match(/base64,([A-Za-z0-9+/=\s]+?)["']/);
  if (!m) throw new Error("nenhum payload base64 encontrado");
  return Buffer.from(m[1].replace(/\s+/g, ""), "base64");
}

/** Gera data-URL WebP desfocado (~16px) para placeholder="blur". */
async function blurDataURL(origem) {
  const buf = await sharp(origem)
    .resize(16, undefined, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 30 })
    .toBuffer();
  return `data:image/webp;base64,${buf.toString("base64")}`;
}

async function main() {
  await mkdir(SAIDA, { recursive: true });
  const OG = path.join(SAIDA, "og");
  await mkdir(OG, { recursive: true });

  /** Cópia JPEG p/ Open Graph (satori decodifica JPEG com segurança). */
  async function gerarOg(origem, nome) {
    await sharp(origem)
      .resize({ width: 880, withoutEnlargement: true })
      .jpeg({ quality: 64, progressive: true })
      .toFile(path.join(OG, `${nome}.jpg`));
  }

  // Fontes editáveis vivem em public/_originais (fallback: public/ raiz).
  const ORIGENS = (await readdir(path.join(PUBLIC, "_originais"), {
    withFileTypes: true,
  }).catch(() => []))
    .filter((e) => e.isFile())
    .map((e) => path.join(PUBLIC, "_originais", e.name));
  if (ORIGENS.length === 0) {
    for (const f of await readdir(PUBLIC)) {
      if (/\.(svg|png)$/.test(f)) ORIGENS.push(path.join(PUBLIC, f));
    }
  }

  const arquivos = ORIGENS.filter((f) => f.endsWith(".svg"));
  const pngs = ORIGENS.filter((f) => f.endsWith(".png"));

  const resultados = [];
  const blur = {};

  for (const caminho of arquivos) {
    const arquivo = path.basename(caminho);
    const fonte = extrairBase64(await readFile(caminho, "utf8"));
    const nome = `${path.parse(arquivo).name}.webp`;
    const saida = path.join(SAIDA, nome);
    const img = sharp(fonte).rotate(); // respeita EXIF
    await img
      .clone()
      .webp({ quality: QUALIDADE, effort: 6 })
      .toFile(saida);
    const { width, height } = await sharp(saida).metadata();
    blur[`/img/${nome}`] = await blurDataURL(saida);
    await gerarOg(fonte, path.parse(arquivo).name);
    resultados.push({
      arquivo,
      antes: (await stat(caminho)).size,
      depois: (await stat(saida)).size,
      nota: `${width}×${height} (jpeg embutido)`,
    });
  }

  for (const caminho of pngs) {
    const arquivo = path.basename(caminho);
    const nome = `${path.parse(arquivo).name}.webp`;
    const saida = path.join(SAIDA, nome);
    await sharp(caminho).webp({ quality: QUALIDADE, effort: 6 }).toFile(saida);
    const { width, height } = await sharp(caminho).metadata();
    blur[`/img/${nome}`] = await blurDataURL(saida);
    await gerarOg(caminho, path.parse(arquivo).name);
    resultados.push({
      arquivo,
      antes: (await stat(caminho)).size,
      depois: (await stat(saida)).size,
      nota: `${width}×${height}`,
    });
  }

  const linhas = Object.entries(blur)
    .map(([chave, valor]) => `  ${JSON.stringify(chave)}: ${JSON.stringify(valor)},`)
    .join("\n");

  await writeFile(
    path.join(RAIZ, "src/data/imagens-blur.ts"),
    `/**
 * Placeholders desfocados (placeholder="blur") das artes do acervo.
 * Gerado por \`scripts/otimizar-imagens.mjs\` — NÃO editar à mão.
 */
export const BLUR_DATA_URL: Record<string, string> = {
${linhas}
};
`,
    "utf8",
  );

  let antes = 0;
  let depois = 0;
  console.log("imagem".padEnd(46), "antes".padStart(8), "depois".padStart(8), "redução".padStart(8));
  for (const r of resultados.sort((a, b) => b.antes - a.antes)) {
    antes += r.antes;
    depois += r.depois;
    console.log(
      r.arquivo.padEnd(46),
      `${kb(r.antes)}K`.padStart(8),
      `${kb(r.depois)}K`.padStart(8),
      `${(100 - (r.depois / r.antes) * 100).toFixed(0)}%`.padStart(8),
      `  ${r.nota}`,
    );
  }
  console.log("-".repeat(80));
  console.log(`total: ${kb(antes)}K → ${kb(depois)}K (${(100 - (depois / antes) * 100).toFixed(0)}% de redução)`);
  console.log(`blurDataURL gravados em src/data/imagens-blur.ts (${Object.keys(blur).length} entradas)`);
}

main().catch((erro) => {
  console.error(erro);
  process.exit(1);
});
