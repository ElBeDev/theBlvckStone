import { ImageResponse } from "next/og";

export const alt = "The Blvck Stone";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The site's voices (docs/DISENO_V4.md): Satori cannot read variable fonts, so
// the condensed display is stood in by static Archivo Narrow Bold for the hook, Archivo for the line under it, JetBrains Mono for the label.
// Satori needs a TTF, which the Google Fonts CSS API serves to clients that do
// not ask for woff2. If a fetch fails the card still renders in the fallback.
async function loadFont(family: string, axes: string, text: string) {
  try {
    const query = `family=${family}:${axes}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(`https://fonts.googleapis.com/css2?${query}`)).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    if (!url) return null;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return null;
  }
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const en = locale === "en";
  const hook = en ? "Your whole plant, one point of accountability." : "Toda tu planta, un solo responsable.";
  const sub = en
    ? "Energy, fleets, financing, construction and tax strategy in one proposal."
    : "Energía, flotas, financiamiento, construcción y estrategia fiscal en una sola propuesta.";
  const kicker = en ? "END-TO-END INDUSTRIAL INTEGRATION" : "INTEGRACIÓN INDUSTRIAL DE PUNTA A PUNTA";
  const wordmark = "THE BLVCK STONE";
  const [display, body, mono] = await Promise.all([
    loadFont("Archivo+Narrow", "wght@700", hook.toUpperCase() + wordmark),
    loadFont("Archivo", "wght@400", sub),
    loadFont("JetBrains+Mono", "wght@500", kicker),
  ]);
  const fonts = [
    ...(display ? [{ name: "Display", data: display, weight: 700 as const, style: "normal" as const }] : []),
    ...(body ? [{ name: "Archivo", data: body, weight: 400 as const, style: "normal" as const }] : []),
    ...(mono ? [{ name: "Mono", data: mono, weight: 500 as const, style: "normal" as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(160deg, #0e2e30 0%, #0b0f10 70%)",
          color: "#f5f8f7",
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width="48" height="48" viewBox="0 0 100 100" fill="none" strokeLinejoin="round" strokeLinecap="round">
            <path d="M 42 10 L 68 50 L 54 50 Q 50 50 50 54 L 50 58 L 12 58 Z" stroke="#1bbcb4" strokeWidth="6" />
            <path d="M 50 50 L 92 50 L 71 88 Z" stroke="#6b7a80" strokeWidth="6" />
          </svg>
          <span style={{ fontSize: 28, fontFamily: "Display", letterSpacing: "0.04em" }}>{wordmark}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 20, fontFamily: "Mono", letterSpacing: "0.12em", color: "#1bbcb4" }}>{kicker}</div>
          <div style={{ fontSize: 104, lineHeight: 1, maxWidth: 1050, fontFamily: "Display", textTransform: "uppercase" }}>{hook}</div>
          <div style={{ fontSize: 28, color: "rgba(245, 248, 247, 0.74)", maxWidth: 900, lineHeight: 1.35 }}>{sub}</div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
