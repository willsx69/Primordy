/* Mede o peso transferido real da home: HTML + JS + CSS + LCP. */
const base = "https://primordy.vercel.app";
const res = await fetch(base);
const html = await res.text();
const htmlBytes = Number(res.headers.get("content-length") ?? html.length);

const recursos = new Set();
for (const m of html.matchAll(/src="(\/_next\/static\/[^"]+\.js)"/g))
  recursos.add(m[1]);
for (const m of html.matchAll(/href="(\/_next\/static\/[^"]+\.css)"/g))
  recursos.add(m[1]);

let jsCss = 0;
const lista = [];
for (const r of recursos) {
  const resp = await fetch(base + r);
  const bytes = (await resp.arrayBuffer()).byteLength;
  jsCss += bytes;
  lista.push([r.split("/").pop(), bytes]);
}

// LCP: imagem do hero como o navegador a recebe (AVIF).
const imgSrc = /src="(\/_next\/image\?url=[^"]+)"/.exec(html)?.[1];
let lcp = 0;
if (imgSrc) {
  const resp = await fetch(base + imgSrc.replace(/&amp;/g, "&"), {
    headers: { Accept: "image/avif,image/webp" },
  });
  lcp = (await resp.arrayBuffer()).byteLength;
}

const fmt = (n) => (n / 1024).toFixed(1) + " KB";
console.log("HTML:        ", fmt(htmlBytes));
console.log("JS+CSS:      ", fmt(jsCss), `(${recursos.size} arquivos)`);
console.log("LCP (AVIF):  ", fmt(lcp));
console.log("TOTAL:       ", fmt(htmlBytes + jsCss + lcp));
console.log("top chunks:");
for (const [n, b] of lista.sort((a, b) => b[1] - a[1]).slice(0, 5))
  console.log("  ", n.padEnd(40), fmt(b));
