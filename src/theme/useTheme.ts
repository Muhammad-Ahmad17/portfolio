import { useEffect, useState } from "react";

export type Theme = "light" | "dark";
export type Accent = "red" | "green";

const root = () => document.documentElement;

function readTheme(): Theme {
  return root().getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function readAccent(): Accent {
  return root().getAttribute("data-accent") === "green" ? "green" : "red";
}

function syncMeta() {
  const meta = document.querySelector('meta[name="theme-color"]');
  const bg = getComputedStyle(root()).getPropertyValue("--bg").trim();
  if (meta && bg) meta.setAttribute("content", bg);
}

function applyTheme(theme: Theme) {
  root().setAttribute("data-theme", theme);
  syncMeta();
}

function applyAccent(accent: Accent) {
  root().setAttribute("data-accent", accent);
  syncMeta();
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme);
  const [accent, setAccentState] = useState<Accent>(readAccent);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    applyAccent(accent);
  }, [accent]);

  function setAccent(next: Accent) {
    localStorage.setItem("accent", next);
    setAccentState(next);
  }

  function toggle(origin?: { clientX: number; clientY: number }) {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const commit = () => {
      localStorage.setItem("theme", next);
      applyTheme(next);
      setTheme(next);
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = document.startViewTransition?.bind(document);
    if (reduce || !start || !origin) {
      commit();
      return;
    }
    const { clientX: x, clientY: y } = origin;
    const end = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = start(commit);
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`],
          },
          { duration: 480, easing: "ease-out", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {});
  }

  return { theme, toggle, accent, setAccent };
}
