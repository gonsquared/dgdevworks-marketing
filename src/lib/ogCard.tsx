import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { photos } from "@/data/photos";
import type { PhotoKey } from "@/data/types";

import { OG_SIZE } from "./ogSize";

export { OG_SIZE };

/** Reads a site photo from /public at build time and inlines it as a data URL for Satori. */
async function photoDataUrl(name: PhotoKey): Promise<string> {
  const file = await readFile(path.join(process.cwd(), "public", photos[name].src));
  return `data:image/jpeg;base64,${file.toString("base64")}`;
}

export interface OgCardInput {
  photo: PhotoKey;
  title: string;
  subtitle?: string;
}

/**
 * Shared Open Graph card: the destination photo full-bleed, a Deep Sulu
 * gradient, and a small jeepney-signboard brand chip, rendered at build
 * time (static export).
 */
export async function renderOgCard({ photo, title, subtitle }: OgCardInput) {
  const src = await photoDataUrl(photo);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: "sans-serif" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> only */}
        <img src={src} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background: "linear-gradient(to top, rgba(10,46,54,0.95) 0%, rgba(10,46,54,0.55) 45%, rgba(10,46,54,0.05) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            width: "100%",
            padding: "64px 72px",
            color: "#ffffff",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                background: "#F6C40C",
                color: "#0A2E36",
                border: "4px solid #B8321F",
                borderRadius: 10,
                padding: "2px 10px",
                fontSize: 28,
                fontWeight: 800,
              }}
            >
              LK
            </div>
            <div style={{ display: "flex", fontSize: 30, fontWeight: 700 }}>Lakbay Kaagapay</div>
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 68, fontWeight: 800, lineHeight: 1.02, maxWidth: 1000 }}>
            {title}
          </div>
          {subtitle && (
            <div style={{ display: "flex", marginTop: 18, fontSize: 28, color: "rgba(255,255,255,0.88)", maxWidth: 980 }}>
              {subtitle}
            </div>
          )}
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
