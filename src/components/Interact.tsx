import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { portfolio } from "@/data/portfolio";
import { bindToast, showToast } from "@/lib/toast";
import { useTheme } from "@/theme/useTheme";

const sections = [
  ["Summary", "summary"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Education", "education"],
  ["Skills", "skills"],
] as const;

type Command = {
  id: string;
  label: string;
  hint: string;
  run: () => void;
};

function go(href: string) {
  if (href.startsWith("#")) {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", href);
    return;
  }
  if (href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("/")) {
    window.location.href = href;
    return;
  }
  window.open(href, "_blank", "noopener,noreferrer");
}

export function Interact({ showNav }: { showNav: boolean }) {
  const { theme, toggle, accent, setAccent } = useTheme();
  const [active, setActive] = useState("summary");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const listId = useId();
  const spotRef = useRef<HTMLDivElement>(null);

  const commands = useMemo<Command[]>(() => {
    const jump = sections.map(([label, id]) => ({
      id: `go-${id}`,
      label,
      hint: "Section",
      run: () => go(`#${id}`),
    }));
    return [
      ...jump,
      { id: "email", label: "Email", hint: portfolio.email, run: () => go(`mailto:${portfolio.email}`) },
      {
        id: "copy",
        label: "Copy email",
        hint: portfolio.email,
        run: async () => {
          try {
            await navigator.clipboard.writeText(portfolio.email);
            showToast("Email copied");
          } catch {
            showToast("Could not copy email");
          }
        },
      },
      { id: "phone", label: "WhatsApp", hint: portfolio.phone, run: () => go(portfolio.phoneHref) },
      ...portfolio.contacts
        .filter((item) => !item.href.startsWith("mailto:") && item.href !== portfolio.phoneHref)
        .map((item) => ({
          id: item.label,
          label: item.label,
          hint: "Open",
          run: () => go(item.href),
        })),
      { id: "resume", label: "Download résumé", hint: "PDF", run: () => go(portfolio.resumePdf) },
      { id: "feed", label: "Feed", hint: "Page", run: () => go("/feed") },
      {
        id: "theme",
        label: theme === "dark" ? "Light mode" : "Dark mode",
        hint: "Theme",
        run: () => toggle({ clientX: window.innerWidth / 2, clientY: 80 }),
      },
      {
        id: "accent",
        label: accent === "red" ? "Green accent" : "Red accent",
        hint: "Theme",
        run: () => setAccent(accent === "red" ? "green" : "red"),
      },
    ];
  }, [theme, toggle, accent, setAccent]);

  const visible = commands.filter((command) => {
    const hay = `${command.label} ${command.hint}`.toLowerCase();
    return hay.includes(query.trim().toLowerCase());
  });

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

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => {
          if (!value) returnFocus.current = document.activeElement as HTMLElement | null;
          return !value;
        });
        setQuery("");
        setCursor(0);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        returnFocus.current?.focus();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setCursor((value) => Math.min(value + 1, Math.max(visible.length - 1, 0)));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setCursor((value) => Math.max(value - 1, 0));
      } else if (event.key === "Enter") {
        event.preventDefault();
        const command = visible[cursor];
        if (!command) return;
        setOpen(false);
        command.run();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, visible, cursor]);

  return (
    <>
      <div className="progress no-print" aria-hidden="true" />
      <div ref={spotRef} className="spotlight no-print" aria-hidden="true" />
      {showNav ? (
        <div className="nav-bar no-print">
          <p className="nav-current" aria-hidden="true">
            {sections.find(([, id]) => id === active)?.[0] ?? "Summary"}
          </p>
          <nav className="section-nav" aria-label="Sections">
            {sections.map(([label, id]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>
                {label}
              </a>
            ))}
            <Link to="/feed">Feed</Link>
          </nav>
          <button
            type="button"
            className="kicker"
            onClick={() => {
              returnFocus.current = document.activeElement as HTMLElement | null;
              setOpen(true);
              setQuery("");
              setCursor(0);
            }}
          >
            <span className="sr-only">Open command palette</span>
            <span aria-hidden="true">Menu</span>
          </button>
        </div>
      ) : null}
      {open ? (
        <div className="palette no-print" role="presentation" onMouseDown={() => setOpen(false)}>
          <div
            className="palette-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Jump to a section or link"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <input
              ref={inputRef}
              value={query}
              placeholder="Jump to…"
              aria-controls={listId}
              aria-activedescendant={visible[cursor] ? `${listId}-${visible[cursor].id}` : undefined}
              onChange={(event) => {
                setQuery(event.target.value);
                setCursor(0);
              }}
            />
            <ul id={listId} role="listbox">
              {visible.length === 0 ? <li className="empty">No matches</li> : null}
              {visible.map((command, index) => (
                <li key={command.id} role="presentation">
                  <button
                    id={`${listId}-${command.id}`}
                    type="button"
                    role="option"
                    aria-selected={index === cursor}
                    className={index === cursor ? "current" : undefined}
                    onMouseEnter={() => setCursor(index)}
                    onClick={() => {
                      setOpen(false);
                      command.run();
                    }}
                  >
                    <span>{command.label}</span>
                    <span className="hint">{command.hint}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
      <p className={`toast no-print${toast ? " show" : ""}`} role="status" aria-live="polite">
        {toast}
      </p>
    </>
  );
}
