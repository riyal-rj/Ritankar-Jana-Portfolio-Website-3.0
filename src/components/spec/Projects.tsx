import { useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { LINKS, REPOS, WRITING, type Repo } from "@/lib/content";
import { useMode } from "@/lib/mode";
import { Reveal, Section } from "./Section";

// Draw each featured project's motif with a family of related curves.
function ProjectPrint({ name }: { name: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 130"
      fill="none"
      stroke="currentColor"
      strokeWidth=".85"
    >
      <g transform="translate(150 65)">
        {Array.from({ length: 35 }, (_, i) => {
          const t = i / 34;
          switch (name) {
            case "whispr":
              return (
                <ellipse
                  key={i}
                  rx={44}
                  ry={18}
                  cx={115 * t - 58}
                  cy={17 * Math.sin(t * 2 * Math.PI)}
                  transform={`rotate(${(t - 0.5) * -38})`}
                />
              );
            case "email-generator":
              return (
                <rect
                  key={i}
                  x="-49"
                  y="-30"
                  width="98"
                  height="60"
                  rx={6}
                  transform={`translate(${t * 78 - 39} ${15 - 30 * t}) rotate(${-30 + 60 * t})`}
                />
              );
            case "stokis-ai":
              return (
                <path
                  key={i}
                  d={`M-151 ${26 * t} Q-90 ${-102 * t} -31 ${14 * t} T45 ${-14 * t} T151 ${40 * t - 26}`}
                  transform={`translate(0 ${30 - 56 * t})`}
                />
              );
            case "trinayan":
              return (
                <ellipse
                  key={i}
                  rx={20 + 76 * t}
                  ry={46 - 24 * t}
                  transform={`rotate(${24 * t - 12})`}
                />
              );
          }
        })}
      </g>
    </svg>
  );
}

function Project({ repo }: { repo: Repo }) {
  const { mode } = useMode();
  const Tag = repo.url ? "a" : "div";
  return (
    <Tag
      className="project"
      {...(repo.url ? { href: repo.url, target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {repo.top && (
        <div className="project-print">
          <ProjectPrint name={repo.title} />
        </div>
      )}
      <div className="project-info">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="mono-label">{repo.kind}</span>
          <span className="font-mono text-xs text-ink-faint">{repo.when}</span>
        </div>
        <h3>
          {repo.title}
          {repo.url && <ArrowUpRight size={23} aria-hidden />}
        </h3>
        <p className="text-[17px] font-medium tracking-tight">{repo.tagline}</p>
        {mode === "full" && (
          <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{repo.detail}</p>
        )}
        {repo.metric && <p className="mt-3 text-sm font-medium text-signal">{repo.metric}</p>}
        <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
          {repo.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Tag>
  );
}

export function Projects() {
  const { mode, setMode } = useMode();
  const [more, setMore] = useState(false);
  const featured = REPOS.filter((repo) => repo.top);
  const visible = more && mode === "full" ? REPOS : featured;
  return (
    <Section
      id="builds"
      kicker="Side projects & writing"
      title={
        <>
          Selected <span className="serif text-signal">projects</span>
        </>
      }
      aside={
        <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          GitHub <ArrowUpRight size={17} />
        </a>
      }
    >
      <div id="project-list" className="grid gap-5 md:grid-cols-2">
        {visible.map((repo, i) => (
          <Reveal key={repo.title} delay={(i % 2) * 0.06}>
            <Project repo={repo} />
          </Reveal>
        ))}
      </div>
      {mode === "scan" && (
        <button
          type="button"
          className="btn btn-ghost mt-6"
          onClick={() => {
            setMode("full");
            setMore(true);
          }}
        >
          Show all projects and full details <Plus size={16} />
        </button>
      )}
      {mode === "full" && (
        <>
          <div className="mt-8 text-center">
            <button
              type="button"
              aria-controls="project-list"
              aria-expanded={more}
              onClick={() => setMore((v) => !v)}
              className="btn btn-ghost"
            >
              {more ? (
                <>
                  Show fewer projects <Minus size={16} />
                </>
              ) : (
                <>
                  Show {REPOS.length - featured.length} more projects <Plus size={16} />
                </>
              )}
            </button>
          </div>
          <Reveal className="mt-14 border-t border-rule pt-8">
            <h3 className="mono-label">Technical writing</h3>
            <ul className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-2">
              {WRITING.map((w) => (
                <li key={w.title}>
                  <p className="text-[20px] font-medium tracking-tight text-ink">{w.title}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{w.detail}</p>
                  <p className="mt-2 text-[13px] text-ink-faint">
                    {w.tags.join(" · ")} · {w.when}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </>
      )}
    </Section>
  );
}
