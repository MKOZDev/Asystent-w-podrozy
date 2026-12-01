import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const palette = {
  navy950: "#0c2236",
  navy900: "#12304a",
  sand400: "#e6d5b8",
  coral600: "#bf4d33",
  coral300: "#f4b9a6",
  mist300: "#c9d3dc",
  white: "#ffffff",
};

const fontDir = join(process.cwd(), "src/assets/fonts");

const fontFiles = [
  { name: "Newsreader", weight: 500, file: "newsreader-latin-500-normal.woff" },
  { name: "Newsreader", weight: 500, file: "newsreader-latin-ext-500-normal.woff" },
  { name: "Figtree", weight: 600, file: "figtree-latin-600-normal.woff" },
  { name: "Figtree", weight: 600, file: "figtree-latin-ext-600-normal.woff" },
] as const;

async function loadFonts() {
  return Promise.all(
    fontFiles.map(async ({ name, weight, file }) => ({
      name,
      weight,
      style: "normal" as const,
      data: await readFile(join(fontDir, file)),
    })),
  );
}

const fonts = await loadFonts();

const siteHost = new URL(siteConfig.url).host;

export function renderOgImage({ heading, kicker }: { heading: string; kicker: string }) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: palette.navy900,
        color: palette.white,
        fontFamily: "Figtree",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <svg width="54" height="64" viewBox="0 0 64 76" fill="none">
          <path d="M32 72s-26-22-26-42a26 26 0 0 1 52 0c0 20-26 42-26 42z" fill={palette.sand400} />
          <path
            d="M18 36 C 24 22, 34 40, 44 24"
            stroke={palette.navy900}
            strokeWidth="2.6"
            strokeDasharray="3 4"
            strokeLinecap="round"
          />
          <circle cx="45" cy="23" r="4.4" fill={palette.coral600} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={{ fontSize: 16, letterSpacing: 3.2, color: palette.sand400 }}>ASYSTENT</span>
          <span style={{ fontFamily: "Newsreader", fontSize: 38, color: palette.white }}>
            <span style={{ color: palette.coral300 }}>w</span>&nbsp;Podróży
          </span>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          fontFamily: "Newsreader",
          fontSize: heading.length > 48 ? 64 : 76,
          lineHeight: 1.05,
          letterSpacing: -1.5,
          maxWidth: 1000,
        }}
      >
        {heading}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingTop: 28,
          borderTop: `2px solid ${palette.navy950}`,
          fontSize: 26,
          color: palette.mist300,
        }}
      >
        <span>{kicker}</span>
        <span style={{ color: palette.sand400 }}>{siteHost}</span>
      </div>
    </div>,
    { ...ogSize, fonts },
  );
}

export const ogKicker = "Plan PDF w 24 h · od 149 zł za cały wyjazd";
