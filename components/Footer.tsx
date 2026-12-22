import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { site } from "@/data/site";
import { LogoMark } from "./Logo";
import { UserIcon } from "./Icons";

/** One quiet line: the mark, the year and the staff sign-in. */
export function Footer({ dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-ink/15 lg:mt-32">
      <div className="container-page flex flex-wrap items-center justify-between gap-4 py-6 pr-20 text-xs text-muted sm:pr-24">
        <p className="flex items-center gap-3">
          <LogoMark className="h-5 w-auto text-ink" />
          © {year} {site.name}. {dict.footer.rights}
        </p>
        <Link href="/admin" prefetch={false} className="inline-flex min-h-11 items-center gap-2 tracking-[0.16em] uppercase hover:text-ink">
          <UserIcon className="size-4" />
          {dict.nav.login}
        </Link>
      </div>
    </footer>
  );
}
