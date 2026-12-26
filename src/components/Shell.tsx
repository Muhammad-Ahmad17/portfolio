import { useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Icon } from "@/components/Icon";
import { Interact, MenuToggle } from "@/components/Interact";
import { portfolio } from "@/data/portfolio";

export function Shell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
    const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <a className="skip no-print" href="#content">
        Skip to content
      </a>
      <Interact showNav={isHome} open={menuOpen} setOpen={setMenuOpen} />
      {isHome ? null : (
        <header className="topbar no-print">
          <Link to="/" className="brand">
            {portfolio.name}
          </Link>
          <nav className="topnav" aria-label="Pages">
            <Link to="/feed" aria-current={pathname === "/feed" ? "page" : undefined}>
              Feed
            </Link>
          </nav>
          <MenuToggle open={menuOpen} onOpen={() => setMenuOpen(true)} />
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
