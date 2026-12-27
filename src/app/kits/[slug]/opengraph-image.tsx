import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";
import { rotuloStatus } from "@/types/catalog";
import { kitPorSlug, colecaoDoKit, todosKits } from "@/data/catalog";
import { siteConfig } from "@/config/site.config";

/**
 * Imagem de compartilhamento por kit (1200×630) — prancha real da ficha
 * sobre a moldura do arquivo. Estática: um PNG por slug gerado no build.
 */
export const alt = "Arte do kit PRIMORDY";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return todosKits.map((kit) => ({ slug: kit.slug }));
}

const cormorant = await readFile(
  join(process.cwd(), "assets/fonts/CormorantGaramond-600.ttf"),
).catch(() => null);

function paraArrayBuffer(b: Buffer): ArrayBuffer {
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
}

export default async function Imagem({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const kit = kitPorSlug(slug);
  if (!kit) return new ImageResponse(<div />, { ...size });

  const colecao = colecaoDoKit(slug);
  const arquivo = (kit.imagens?.[0]?.src ?? "/img/Kit_01_Estratos_do_Tempo.webp")
    .replace("/img/", "/img/og/")
    .replace(/\.webp$/, ".jpg");
  const buf = await readFile(join(process.cwd(), "public", arquivo), "base64");
  const src = `data:image/jpeg;base64,${buf}`;
  const serif = cormorant ? "Cormorant" : undefined;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#f2e8d0",
          padding: "26px",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            height: "100%",
            border: "2px solid #6b6558",
            padding: "12px",
          }}
        >
          <div
            style={{
              display: "flex",
              width: "100%",
              height: "100%",
              border: "1px solid #cfc5ac",
              padding: "40px 52px",
              alignItems: "center",
              gap: "56px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <div style={{ display: "flex", fontSize: 19, letterSpacing: "0.3em", color: "#6b6558" }}>
                {`${colecao?.codigo ?? "COL. 01"} · FICHA ${kit.codigo}`}
              </div>
              <div
                style={{
                  display: "flex",
                  marginTop: 24,
                  fontSize: 66,
                  lineHeight: 1.05,
                  color: "#211c18",
                  fontFamily: serif,
                  fontWeight: 600,
                }}
              >
                {kit.nome}
              </div>
              <div style={{ display: "flex", marginTop: 26, fontSize: 24, color: "#5c3d2a", fontFamily: serif, fontStyle: "italic" }}>
                {rotuloStatus(kit)} · Pedido pelo WhatsApp
              </div>
              <div style={{ display: "flex", marginTop: 30, fontSize: 21, letterSpacing: "0.2em", color: "#9a4526" }}>
                {siteConfig.marca.nome}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                border: "1px solid #6b6558",
                padding: 10,
                backgroundColor: "#e6ddc9",
              }}
            >
              <img src={src} width={315} height={394} alt={`Arte do kit ${kit.nome}`} style={{ display: "flex", objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: cormorant ? [{ name: "Cormorant", data: paraArrayBuffer(cormorant), style: "normal" }] : undefined,
    },
  );
}
