import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { LINKS, REPOS, WRITING } from "@/lib/content";
import { useMode } from "@/lib/mode";
import { Reveal, Section } from "./Section";

export function Projects() {
  const { mode } = useMode();
  const [more, setMore] = useState(false);
  const repos = more && mode === "full" ? REPOS : REPOS.filter((r) => r.top);
  const hidden = REPOS.length - REPOS.filter((r) => r.top).length;

  return (
    <Section
      id="builds"
      kicker="Projects & writing"
      title={
        <>
          Built on my <span className="serif text-signal">own time.</span>
        </>
      }
      lede="Side projects, a hackathon and long-form writing. Mostly distributed backends and applied AI."
      aside={
        <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          GitHub <ArrowUpRight className="h-4 w-4" />
        </a>
      }
    >
      <ul className="border-t border-rule">
        {repos.map((r, i) => {
          const Tag = r.url ? "a" : "div";
          return (
            <li key={r.title} className="border-b border-rule">
              <Reveal delay={(i % 4) * 0.04}>
                <Tag
                  {...(r.url ? { href: r.url, target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group grid grid-cols-1 gap-3 py-6 md:grid-cols-[1fr_1.5fr_auto] md:items-baseline md:gap-12"
                >
                  <div>
                    <p className="flex items-center gap-2 text-[18px] font-medium tracking-tight text-ink">
                      {r.tagline}
                      {r.url && (
                        <ArrowUpRight
                          className="h-4 w-4 text-ink-faint transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                          aria-hidden
                        />
                      )}
                    </p>
                    <p className="mt-1 font-mono text-[12px] text-ink-faint">
                      {r.title} · {r.when}
                    </p>
                  </div>
                  <div>
                    <p className="text-[15px] leading-[1.7] text-ink-soft">{r.detail}</p>
                    <p className="mt-3 text-[12.5px] text-ink-faint">{r.tags.join(" · ")}</p>
                  </div>
                  {r.metric ? (
                    <p className="text-[14px] font-medium text-ink md:text-right">{r.metric}</p>
                  ) : (
                    <span />
                  )}
                </Tag>
              </Reveal>
            </li>
          );
        })}
      </ul>

      {mode === "full" && (
        <button
          type="button"
          onClick={() => setMore((v) => !v)}
          className="mt-6 text-[13.5px] text-signal hover:opacity-80"
        >
          {more ? "Show fewer" : `Show ${hidden} more projects`}
        </button>
      )}

      {mode === "full" && (
        <Reveal>
          <div className="mt-12">
            <p className="mono-label">Writing</p>
            <ul className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-2">
              {WRITING.map((w) => (
                <li key={w.title}>
                  <p className="text-[18px] font-medium tracking-tight text-ink">{w.title}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{w.detail}</p>
                  <p className="mt-2 text-[12.5px] text-ink-faint">
                    {w.tags.join(" · ")} · {w.when}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      )}
    </Section>
  );
}
