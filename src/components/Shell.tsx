import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { portfolio } from "@/data/portfolio";
import { useTheme } from "@/theme/useTheme";

export function Shell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { theme, toggle } = useTheme();
  const isHome = pathname === "/";

  return (
    <>
      <a className="skip no-print" href="#content">
        Skip to content
      </a>
      {isHome ? null : (
        <header className="topbar no-print">
          <Link to="/" className="brand">
            {portfolio.name}
          </Link>
          <button type="button" className="theme" onClick={toggle} aria-pressed={theme === "dark"}>
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
        </header>
      )}
      <main id="content">{children}</main>
      <footer className="no-print">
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
