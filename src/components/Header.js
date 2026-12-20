"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import { navLinks } from "@/data/site";

export default function Header() {
  const pathname = usePathname() || "/";

  return (
    <header className="site-header">
      <div className="wide site-header__inner">
        <Link href="/" className="logo">
          Jennifer Neal-Teekasingh
        </Link>
        <nav aria-label="Main" className="main-nav">
          {navLinks.map(({ href, label }) => {
            const current =
              pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                aria-current={current ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
