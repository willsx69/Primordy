import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";

/**
 * Apple Touch Icon (180×180) — "P" serifado da marca sobre Terracota.
 * Usado por iOS/macOS ao adicionar à Tela de Início e em alguns apps
 * (Notes, iMessage) que ignoram SVG para ícones de site.
 */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const font = await readFile(
  join(process.cwd(), "assets/fonts/CormorantGaramond-600.ttf"),
).catch(() => null);

function paraArrayBuffer(b: Buffer): ArrayBuffer {
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
}

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#8a3819",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 118,
            color: "#faf4e6",
            fontFamily: font ? "Cormorant" : undefined,
            fontWeight: 600,
            lineHeight: 1,
            transform: "translateY(4px)",
          }}
        >
          P
        </div>
      </div>
    ),
    {
      ...size,
      fonts: font
        ? [{ name: "Cormorant", data: paraArrayBuffer(font), style: "normal" }]
        : undefined,
    },
  );
}
