import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { serif, sans } from "@/lib/fonts";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `404 | ${site.name}`,
  robots: { index: false },
};

// Shown for URLs that match no route at all. Kept in all three languages.
export default function GlobalNotFound() {
  return (
    <html lang="az" className={`${serif.variable} ${sans.variable}`}>
      <body className="flex min-h-dvh items-center">
        <main className="container-page py-24">
          <p className="eyebrow">404</p>
          <h1 className="mt-4 text-5xl sm:text-6xl">Səhifə tapılmadı</h1>
          <p className="mt-3 text-xl text-muted" lang="en">
            Page not found
          </p>
          <p className="mt-1 text-xl text-muted" lang="ru">
            Страница не найдена
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/az" className="btn-primary">
              Ana səhifə
            </Link>
            <Link href="/en" className="btn-outline" lang="en">
              Home
            </Link>
            <Link href="/ru" className="btn-outline" lang="ru">
              Главная
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
