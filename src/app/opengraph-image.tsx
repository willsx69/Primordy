import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";

/**
 * Imagem de compartilhamento da home (1200×630) — composição da identidade
 * PRIMORDY: pergaminho, moldura dupla de arquivo, tipografia serifada e a
 * arte oficial da Coleção I. Gerada em build (rota estaticamente otimizada).
 */
export const alt =
  "PRIMORDY — Arquivo de Mundos Antigos. Papelaria autoral e colecionáveis inspirados em mundos antigos.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Fonte da marca versionada em assets/fonts (evita rede no build). */
const cormorant = await readFile(
  join(process.cwd(), "assets/fonts/CormorantGaramond-600.ttf"),
).catch(() => null);

/** satori exige ArrayBuffer exato (Buffer compartilha pool do Node). */
function paraArrayBuffer(b: Buffer): ArrayBuffer {
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
}

/* Arte local lida do disco (padrão oficial p/ assets em next/og). */
const arte = await readFile(
  join(process.cwd(), "public/img/og/Hero_PRIMORDY_4x5.jpg"),
  "base64",
);
const arteSrc = `data:image/jpeg;base64,${arte}`;

export default function Imagem() {
  const serif = cormorant ? "Cormorant" : undefined;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#f2e8d0",
          padding: "28px",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            height: "100%",
            border: "2px solid #6b6558",
            padding: "14px",
          }}
        >
          <div
            style={{
              display: "flex",
              width: "100%",
              height: "100%",
              border: "1px solid #cfc5ac",
              padding: "48px 56px",
              alignItems: "center",
              gap: "48px",
            }}
          >
            {/* Coluna editorial */}
            <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  fontSize: 20,
                  letterSpacing: "0.32em",
                  color: "#6b6558",
                }}
              >
                ARQUIVO DE MUNDOS ANTIGOS
              </div>
              <div
                style={{
                  display: "flex",
                  marginTop: 28,
                  fontSize: 92,
                  letterSpacing: "0.22em",
                  color: "#211c18",
                  fontFamily: serif,
                  fontWeight: 600,
                }}
              >
                PRIMORDY
              </div>
              <div
                style={{
                  display: "flex",
                  marginTop: 36,
                  fontSize: 38,
                  color: "#5c3d2a",
                  fontFamily: serif,
                  fontStyle: "italic",
                }}
              >
                Cada descoberta guarda uma história.
              </div>
              <div
                style={{
                  display: "flex",
                  marginTop: 44,
                  fontSize: 22,
                  color: "#6b6558",
                }}
              >
                Papelaria autoral & colecionáveis · Pedidos pelo WhatsApp
              </div>
              <div
                style={{
                  display: "flex",
                  marginTop: 18,
                  fontSize: 22,
                  color: "#4a5a3c",
                }}
              >
                @primordycolectyon
              </div>
            </div>

            {/* Prancha do destaque */}
            <div
              style={{
                display: "flex",
                border: "1px solid #6b6558",
                padding: 10,
                backgroundColor: "#e6ddc9",
              }}
            >
              <img
                src={arteSrc}
                width={300}
                height={375}
                alt="Arte da coleção em destaque da PRIMORDY"
                style={{ display: "flex", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: cormorant
        ? [{ name: "Cormorant", data: paraArrayBuffer(cormorant), style: "normal" }]
        : undefined,
    },
  );
}
