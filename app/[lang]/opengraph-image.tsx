import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { site } from "@/data/site";

export const alt = `${site.name}, interior design studio in Baku`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Default social-sharing image for every page (project pages use their cover photo).
// Text is kept in Latin letters so it renders with the built-in font.
export default async function OpengraphImage() {
  const photo = await readFile(path.join(process.cwd(), "public/images/hero.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#f6f3ee" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 520, padding: 64 }}>
          <div style={{ fontSize: 22, letterSpacing: 6, color: "#56634f" }}>INTERIOR DESIGN · BAKU</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 84, color: "#23211f", lineHeight: 1 }}>{site.shortName}</div>
            <div style={{ fontSize: 30, color: "#5d5853", marginTop: 20 }}>Residential · Commercial · 3D</div>
          </div>
        </div>
        <img src={src} alt="" width={680} height={630} style={{ objectFit: "cover" }} />
      </div>
    ),
    size,
  );
}
