import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useMode, useTheme } from "@/lib/mode";

export const NAV = [
  { label: "About", href: "#abstract", primary: true },
  { label: "What I do", href: "#capabilities", primary: true },
  { label: "Experience", href: "#trace", primary: true },
  { label: "Recommendations", href: "#review", primary: true },
  { label: "Stack", href: "#stack", primary: false },
  { label: "Projects", href: "#builds", primary: true },
  { label: "Education", href: "#education", primary: false },
  { label: "Contact", href: "#contact", primary: true },
];

/** Reading depth: a 30-second recruiter scan or the full detail. */
export function ModeSwitch() {
  const { mode, setMode } = useMode();
  const opts = [
    { v: "scan" as const, label: "30-sec read" },
    { v: "full" as const, label: "Full detail" },
  ];
  return (
    <div
      role="radiogroup"
      aria-label="Reading depth"
      className="flex rounded-full border border-rule p-0.5"
    >
      {opts.map((o) => (
        <button
          key={o.v}
          type="button"
          role="radio"
          aria-checked={mode === o.v}
          onClick={() => setMode(o.v)}
          className={`whitespace-nowrap rounded-full px-3 py-1 text-[12px] transition-colors ${
            mode === o.v ? "bg-ink text-paper" : "text-ink-soft hover:text-ink"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Masthead({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = NAV.map((n) => document.querySelector(n.href)).filter((e): e is Element => !!e);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-rule bg-paper/75 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <a
          href="#top"
          className="group flex shrink-0 items-baseline gap-1.5 whitespace-nowrap text-[15px] font-semibold tracking-tight text-ink"
        >
          Ritankar Jana
          <span className="serif text-[17px] font-light text-signal transition-transform group-hover:rotate-12">
            ✦
          </span>
        </a>

        <nav aria-label="Sections" className="hidden items-center gap-1 xl:flex">
          {NAV.filter((n) => n.primary).map((n) => (
            <a
              key={n.href}
              href={n.href}
              aria-current={active === n.href ? "true" : undefined}
              className={`whitespace-nowrap px-2.5 py-1 text-[13px] transition-colors ${
                active === n.href ? "text-ink" : "text-ink-faint hover:text-ink"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command menu"
            className="hidden h-8 items-center whitespace-nowrap rounded-full border border-rule px-3 font-mono text-[11px] text-ink-faint transition-colors hover:text-ink sm:flex"
          >
            {isMac ? "⌘K" : "Ctrl K"}
          </button>
          <button
            type="button"
            onClick={toggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-rule text-ink-faint transition-colors hover:text-ink"
          >
            {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
