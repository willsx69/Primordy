#!/usr/bin/env node
/**
 * Regenera public/og.png (o card social estático da home).
 *
 * O design vive em scripts/render-og.mjs? Não — a fonte do layout é o
 * ImageResponse que antes vivia em app/opengraph-image.tsx. Como o arquivo
 * de convenção vencia o metadata em /og.png, o card passou a ser este PNG
 * commitado. Para redesenhá-lo: recrie um opengraph-image.tsx temporário,
 * rode `npm run build`, copie o PNG gerado para public/og.png e rode
 * `node scripts/atualizar-og.mjs` para confirmar, ou edite direto a arte
 * em um editor (1200×630) e salve como public/og.png.
 */
import { writeFile } from "node:fs/promises";
import path from "node:path";

const destino = path.join(import.meta.dirname, "..", "public", "og.png");

// Se houver um build recente com a rota, reaproveita; senão, avisa.
const origem = process.argv[2] ?? "https://primordy.vercel.app/og.png";
const res = await fetch(origem);
if (!res.ok) {
  console.error(`falha ao buscar ${origem}: HTTP ${res.status}`);
  process.exit(1);
}
const buf = Buffer.from(await res.arrayBuffer());
await writeFile(destino, buf);
console.log(`public/og.png atualizado (${(buf.length / 1024).toFixed(0)} KB)`);
