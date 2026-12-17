"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  /** Exact match only (used for the home link). */
  exact?: boolean;
  onClick?: () => void;
};

export function NavLink({ href, children, className = "", exact = false, onClick }: Props) {
  const pathname = usePathname();
  const active = exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      onClick={onClick}
      className={`${className} ${active ? "text-ink" : "text-muted hover:text-ink"} transition-colors`}
    >
      {children}
    </Link>
  );
}
