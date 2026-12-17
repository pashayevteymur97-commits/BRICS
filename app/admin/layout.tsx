import type { Metadata } from "next";
import "../globals.css";
import { sans, serif } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Admin | BRICS",
  robots: { index: false, follow: false },
};

// Separate root layout: the admin panel has no public header, footer or languages.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="az" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
