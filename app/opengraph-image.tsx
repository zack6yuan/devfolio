import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const line = "rgba(255,255,255,.18)";

// Bold Inter for the name (the built-in OG font has no bold). Falls back to
// the default font if Google Fonts can't be reached at build time.
async function loadInter(weight: number, text: string) {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=Inter:wght@${weight}&text=${encodeURIComponent(text)}`,
      )
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

// Social card in the hero's style: ink, grid lines, portrait, lowercase name.
export default async function Image() {
  const portrait = await readFile(join(process.cwd(), "public/images/og-portrait.png"));
  const portraitSrc = `data:image/png;base64,${portrait.toString("base64")}`;
  const [bold, medium] = await Promise.all([
    loadInter(700, "zack yuan"),
    loadInter(500, "Full Stack Web Developer Tulsa, OK"),
  ]);
  const fonts = [
    ...(bold ? [{ name: "Inter", data: bold, weight: 700 as const }] : []),
    ...(medium ? [{ name: "Inter", data: medium, weight: 500 as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#141210",
          color: "#fff",
          fontFamily: fonts.length ? "Inter" : "sans-serif",
        }}
      >
        <div style={{ position: "absolute", top: 0, bottom: 0, left: 120, borderLeft: `1px solid ${line}` }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, left: 1080, borderLeft: `1px solid ${line}` }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 190, borderTop: `1px solid ${line}` }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 403, borderTop: `1px solid ${line}` }} />

        <img
          src={portraitSrc}
          alt=""
          height={560}
          style={{ position: "absolute", bottom: 0, right: 150, height: 560 }}
        />

        <div
          style={{
            position: "absolute",
            left: 132,
            bottom: 56,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 500, letterSpacing: -1.2 }}>
            <div style={{ width: 40, height: 1, background: "#fff" }} />
            <span>Full Stack Web Developer</span>
            <span style={{ color: "#7A766F" }}>Tulsa, OK</span>
          </div>
          <div style={{ display: "flex", fontSize: 168, fontWeight: 700, lineHeight: 0.85, letterSpacing: -15 }}>
            zack yuan
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
