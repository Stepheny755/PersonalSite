"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeSwitcher from "./themeswitch";

const pages = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/notes", label: "Notes" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <Link href="/" className="site-name !no-underline">Stephen Yang</Link>
      <div className="header-actions">
        <nav aria-label="Main navigation">
          {pages.map(({ href, label }) => (
            <Link key={href} href={href} className="!no-underline" aria-current={pathname === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <ThemeSwitcher />
      </div>
    </header>
  );
}
