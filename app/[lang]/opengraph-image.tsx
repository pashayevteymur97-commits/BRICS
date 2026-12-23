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
  const logo = await readFile(path.join(process.cwd(), "public/brand/logo-on-dark.svg"));
  const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`;
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#121212" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 520, padding: 64 }}>
          <div style={{ fontSize: 22, letterSpacing: 6, color: "#cdbfa8" }}>INTERIOR DESIGN · BAKU</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <img src={logoSrc} alt="" width={392} height={99} />
            <div style={{ fontSize: 30, color: "#a8a39b", marginTop: 20 }}>Residential · Commercial · 3D</div>
          </div>
        </div>
        <img src={src} alt="" width={680} height={630} style={{ objectFit: "cover" }} />
      </div>
    ),
    size,
  );
}
