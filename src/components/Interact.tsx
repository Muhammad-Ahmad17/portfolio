import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Icon } from "@/components/Icon";
import { portfolio } from "@/data/portfolio";
import { bindToast } from "@/lib/toast";
import { useTheme } from "@/theme/useTheme";

const sections = [
  ["Summary", "summary"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Education", "education"],
  ["Skills", "skills"],
] as const;

export function MenuToggle({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  return (
    <button type="button" className="burger" aria-label="Open menu" aria-expanded={open} aria-haspopup="dialog" onClick={onOpen}>
      <span aria-hidden="true" />
      <span aria-hidden="true" />
      <span aria-hidden="true" />
    </button>
  );
}

type InteractProps = { showNav: boolean; open: boolean; setOpen: (open: boolean) => void };

export function Interact({ showNav, open, setOpen }: InteractProps) {
  const { theme, toggle } = useTheme();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [active, setActive] = useState("summary");
  const [toast, setToast] = useState("");
  const spotRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const openMenu = () => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  };

  const closeMenu = () => {
    setOpen(false);
    returnFocus.current?.focus();
  };

  const goSection = (id: string) => {
    setOpen(false);
    if (pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    } else {
      navigate({ pathname: "/", hash: id });
    }
  };

  useEffect(() => {
    return bindToast((message) => {
      setToast(message);
      window.setTimeout(() => setToast(""), 2200);
    });
  }, []);

  useEffect(() => {
    const nodes = [...document.querySelectorAll<HTMLElement>("section[id]")];
    if (nodes.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const seen = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (seen?.target.id) setActive(seen.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [showNav]);

  useEffect(() => {
    const nodes = [...document.querySelectorAll<HTMLElement>(".reveal")];
    if (nodes.length === 0) return;
    if (!document.documentElement.classList.contains("motion")) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14 },
    );
    nodes.forEach((node) => observer.observe(node));
    const fallback = window.setTimeout(() => nodes.forEach((node) => node.classList.add("is-in")), 900);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [showNav]);

  useEffect(() => {
    const spot = spotRef.current;
    if (!spot) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return;
    const move = (event: PointerEvent) => {
      spot.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
      spot.classList.add("on");
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      const progress = max > 0 ? root.scrollTop / max : 0;
      document.documentElement.style.setProperty("--scroll", String(progress));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu open: lock page scroll, move focus in, close on Escape.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Ctrl/Cmd + K still opens the menu for keyboard users.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) closeMenu();
        else openMenu();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const contacts = [
    { label: "Email", value: portfolio.email, href: `mailto:${portfolio.email}` },
    { label: "WhatsApp", value: portfolio.phone, href: portfolio.phoneHref },
    ...portfolio.contacts
      .filter((item) => !item.href.startsWith("mailto:") && item.href !== portfolio.phoneHref)
      .map((item) => ({ label: item.label, value: "", href: item.href })),
  ];

  let step = 0;
  const delay = () => ({ ["--i" as string]: step++ });

  return (
    <>
      <div className="progress no-print" aria-hidden="true" />
      <div ref={spotRef} className="spotlight no-print" aria-hidden="true" />
      {showNav ? (
        <div className="nav-bar no-print">
          <nav className="section-nav" aria-label="Sections">
            {sections.map(([label, id]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>
                {label}
              </a>
            ))}
            <Link to="/feed">Feed</Link>
          </nav>
          <MenuToggle open={open} onOpen={openMenu} />
        </div>
      ) : null}

      {open ? (
        <div className="menu no-print" role="presentation" onMouseDown={closeMenu}>
          <div
            className="menu-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="menu-top">
              <p>{portfolio.name}</p>
              <button ref={closeRef} type="button" className="burger is-open" aria-label="Close menu" onClick={closeMenu}>
                <span aria-hidden="true" />
                <span aria-hidden="true" />
                <span aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Sections" className="menu-group">
              <h2>On this page</h2>
              <ul>
                {sections.map(([label, id]) => (
                  <li key={id} style={delay()}>
                    <a
                      href={`/#${id}`}
                      onClick={(event) => {
                        event.preventDefault();
                        goSection(id);
                      }}
                    >
                      {label}
                      <Icon name="arrow" className="icon inline" />
                    </a>
                  </li>
                ))}
                <li style={delay()}>
                  <Link to="/feed" onClick={() => setOpen(false)}>
                    Feed
                    <Icon name="arrow" className="icon inline" />
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="Contact" className="menu-group">
              <h2>Get in touch</h2>
              <ul>
                {contacts.map((item) => (
                  <li key={item.label} style={delay()}>
                    <a
                      href={item.href}
                      {...(/^https?:/i.test(item.href) ? { target: "_blank", rel: "noreferrer" } : {})}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                      {item.value ? <span className="menu-value">{item.value}</span> : null}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="menu-foot" style={delay()}>
              <a className="download" href={portfolio.resumePdf} onClick={() => setOpen(false)}>
                Download résumé
              </a>
              <button
                type="button"
                className="theme"
                onClick={(event) => toggle({ clientX: event.clientX, clientY: event.clientY })}
                aria-pressed={theme === "dark"}
              >
                {theme === "dark" ? "Light mode" : "Dark mode"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <p className={`toast no-print${toast ? " show" : ""}`} role="status" aria-live="polite">
        {toast}
      </p>
    </>
  );
}
