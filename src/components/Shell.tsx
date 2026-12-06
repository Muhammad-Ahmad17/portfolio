import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { portfolio } from "@/data/portfolio";
import { useTheme } from "@/theme/useTheme";

const sections = [
  ["Education", "/#education"],
  ["Skills", "/#skills"],
  ["Projects", "/#projects"],
  ["Experience", "/#experience"],
  ["Notes", "/#notes"],
] as const;

export function SectionNav() {
  return (
    <nav className="section-nav" aria-label="Sections">
      {sections.map(([label, href]) => (
        <a key={href} href={href}>
          {label}
        </a>
      ))}
    </nav>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { theme, toggle } = useTheme();
  const isHome = pathname === "/";

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className="topbar">
        {isHome ? null : (
          <Link to="/" className="brand">
            {portfolio.name}
          </Link>
        )}
        <SectionNav />
        <button type="button" className="theme" onClick={toggle} aria-pressed={theme === "dark"}>
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>
      </header>
      <main id="content">{children}</main>
      <footer>
        <p>
          {portfolio.name} · {portfolio.location}
        </p>
        <p>
          <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
          {" · "}
          <Link to="/notes">Notes</Link>
        </p>
      </footer>
    </>
  );
}
