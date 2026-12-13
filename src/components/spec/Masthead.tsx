import { useEffect, useState } from "react";
import * as Menu from "@radix-ui/react-dropdown-menu";
import { ArrowUpRight, ChevronDown, Menu as MenuIcon, Moon, Search, Sun } from "lucide-react";
import { useTheme } from "@/lib/mode";
import { NAV } from "@/lib/navigation";

export function Masthead({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { theme, toggle } = useTheme();
  const [active, setActive] = useState("#top");
  useEffect(() => {
    const sections = NAV.map((n) => document.querySelector(n.href));
    const update = () => {
      const passed = sections.filter((s) => s && s.getBoundingClientRect().top <= 125);
      setActive("#" + (passed.at(-1)?.id ?? "top"));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const menu = (mobile: boolean) => (
    <Menu.Root modal={false}>
      <Menu.Trigger
        className={mobile ? "icon-btn mobile-menu" : "nav-link"}
        aria-label={mobile ? "Open navigation" : "More sections"}
        aria-current={
          !mobile && NAV.some((n) => !n.primary && n.href === active) ? "true" : undefined
        }
      >
        {mobile ? (
          <MenuIcon size={23} />
        ) : (
          <>
            More <ChevronDown size={14} />
          </>
        )}
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Content className="nav-menu" align="end" sideOffset={12} collisionPadding={12}>
          {NAV.filter((n) => mobile || !n.primary).map((n) => (
            <Menu.Item key={n.href} asChild>
              <a aria-current={active === n.href ? "location" : undefined} href={n.href}>
                {n.label}
              </a>
            </Menu.Item>
          ))}
          <Menu.Separator className="my-1 h-px bg-rule" />
          <Menu.Item onSelect={() => requestAnimationFrame(onOpenPalette)}>
            <Search size={15} /> Quick search{" "}
            <kbd>
              {typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform)
                ? "⌘"
                : "Ctrl"}{" "}
              K
            </kbd>
          </Menu.Item>
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  );

  return (
    <header className="masthead">
      <div className="wrap topbar">
        <a href="#top" className="monogram" aria-label="Ritankar Jana home">
          RJ<span>.</span>
        </a>
        <nav aria-label="Sections" className="desktop-nav">
          {NAV.filter((n) => n.primary).map((n) => (
            <a
              key={n.href}
              href={n.href}
              aria-current={active === n.href ? "location" : undefined}
              className="nav-link"
            >
              {n.label}
            </a>
          ))}
          {menu(false)}
        </nav>
        <div className="nav-actions">
          <button
            type="button"
            onClick={toggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="icon-btn"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <a href="#contact" className="btn btn-dark">
            Let's talk <ArrowUpRight size={17} />
          </a>
          {menu(true)}
        </div>
      </div>
    </header>
  );
}
