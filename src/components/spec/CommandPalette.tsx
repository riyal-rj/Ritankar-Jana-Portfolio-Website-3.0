import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { LINKS } from "@/lib/content";
import { useMode, useTheme } from "@/lib/mode";
import { NAV } from "./Masthead";

export function CommandPalette({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  const { toggle } = useTheme();
  const { mode, setMode } = useMode();
  const [toast, setToast] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const run = (fn: () => void) => {
    fn();
    setOpen(false);
  };
  const go = (href: string) =>
    run(() => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }));
  const ext = (url: string) => run(() => window.open(url, "_blank", "noopener,noreferrer"));

  const copyEmail = () => {
    navigator.clipboard?.writeText(LINKS.email).then(
      () => {
        setToast("Email copied to clipboard");
        setTimeout(() => setToast(""), 2200);
      },
      () => {},
    );
    setOpen(false);
  };

  const item =
    "flex cursor-pointer items-center justify-between gap-4 mx-2 rounded-lg px-3 py-2.5 text-[13.5px] text-ink-soft data-[selected=true]:bg-sunk data-[selected=true]:text-ink";
  const group =
    "[&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.12em] [&_[cmdk-group-heading]]:text-ink-faint";

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-ink/40 px-4 pt-[14vh] backdrop-blur-sm"
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <Command
            label="Command palette"
            loop
            className="sheet w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center gap-2 border-b border-rule px-4">
              <span className="font-mono text-signal">›</span>
              <Command.Input
                autoFocus
                placeholder="Jump to a section, copy email, open GitHub…"
                className="h-12 w-full bg-transparent font-mono text-[13px] text-ink outline-none placeholder:text-ink-faint"
              />
              <kbd className="tag">esc</kbd>
            </div>
            <Command.List className="max-h-[50vh] overflow-y-auto pb-2">
              <Command.Empty className="px-4 py-6 font-mono text-[12px] text-ink-faint">
                No match — try "email" or "experience".
              </Command.Empty>
              <Command.Group heading="Actions" className={group}>
                <Command.Item className={item} onSelect={copyEmail}>
                  Copy email address <span className="opacity-60">{LINKS.email}</span>
                </Command.Item>
                <Command.Item
                  className={item}
                  onSelect={() => run(() => setMode(mode === "scan" ? "full" : "scan"))}
                >
                  {mode === "scan" ? "Switch to full spec" : "Switch to 30-second scan"}
                  <span className="opacity-60">mode</span>
                </Command.Item>
                <Command.Item className={item} onSelect={() => run(toggle)}>
                  Toggle light / dark <span className="opacity-60">theme</span>
                </Command.Item>
              </Command.Group>
              <Command.Group heading="Sections" className={group}>
                {NAV.map((n) => (
                  <Command.Item
                    key={n.href}
                    className={item}
                    onSelect={() => go(n.href)}
                    value={`section ${n.label}`}
                  >
                    {n.label} <span className="opacity-60">↵</span>
                  </Command.Item>
                ))}
              </Command.Group>
              <Command.Group heading="Elsewhere" className={group}>
                <Command.Item className={item} onSelect={() => ext(LINKS.linkedin)}>
                  LinkedIn <span className="opacity-60">↗</span>
                </Command.Item>
                <Command.Item className={item} onSelect={() => ext(LINKS.github)}>
                  GitHub <span className="opacity-60">↗</span>
                </Command.Item>
                <Command.Item className={item} onSelect={() => ext(LINKS.leetcode)}>
                  LeetCode <span className="opacity-60">↗</span>
                </Command.Item>
                <Command.Item className={item} onSelect={() => ext(LINKS.x)}>
                  X / Twitter <span className="opacity-60">↗</span>
                </Command.Item>
              </Command.Group>
            </Command.List>
          </Command>
        </div>
      )}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-[110] -translate-x-1/2 bg-ink px-4 py-2.5 font-mono text-[12px] text-paper"
        >
          <span className="text-ok">✓</span> {toast}
        </div>
      )}
    </>
  );
}
