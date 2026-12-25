import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Icon } from "@/components/Icon";
import { Interact } from "@/components/Interact";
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
      <Interact showNav={isHome} />
      {isHome ? null : (
        <header className="topbar no-print">
          <Link to="/" className="brand">
            {portfolio.name}
          </Link>
          <nav className="topnav" aria-label="Pages">
            <Link to="/feed" aria-current={pathname === "/feed" ? "page" : undefined}>
              Feed
            </Link>
            <Link to="/notes" aria-current={pathname.startsWith("/notes") ? "page" : undefined}>
              Notes
            </Link>
          </nav>
          <button
            type="button"
            className="theme"
            onClick={(event) => toggle({ clientX: event.clientX, clientY: event.clientY })}
            aria-pressed={theme === "dark"}
          >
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
          <Link to="/feed">Feed</Link>
          {" · "}
          <Link to="/notes">Notes</Link>
        </p>
        <p>
          <a className="to-top" href="#content" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
            <Icon name="up" className="icon inline" /> Back to top
          </a>
        </p>
      </footer>
    </>
  );
}
