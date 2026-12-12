import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/** "scan" is the 30-second recruiter read; "full" is the complete engineering spec. */
export type ReadMode = "scan" | "full";

const Ctx = createContext<{ mode: ReadMode; setMode: (m: ReadMode) => void }>({
  mode: "full",
  setMode: () => {},
});

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ReadMode>("full");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("read-mode");
      if (saved === "scan" || saved === "full") setModeState(saved);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const setMode = (m: ReadMode) => {
    setModeState(m);
    try {
      localStorage.setItem("read-mode", m);
    } catch {
      /* storage unavailable */
    }
  };

  return <Ctx.Provider value={{ mode, setMode }}>{children}</Ctx.Provider>;
}

export const useMode = () => useContext(Ctx);

export type Theme = "light" | "dark";

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>("light");
  useEffect(() => {
    setThemeState(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);
  const setTheme = (t: Theme) => {
    document.documentElement.dataset.theme = t;
    try {
      localStorage.setItem("theme", t);
    } catch {
      /* storage unavailable */
    }
    setThemeState(t);
    window.dispatchEvent(new CustomEvent("themechange", { detail: t }));
  };
  useEffect(() => {
    const on = (e: Event) => setThemeState((e as CustomEvent<Theme>).detail);
    window.addEventListener("themechange", on);
    return () => window.removeEventListener("themechange", on);
  }, []);
  return { theme, toggle: () => setTheme(theme === "dark" ? "light" : "dark") };
}
