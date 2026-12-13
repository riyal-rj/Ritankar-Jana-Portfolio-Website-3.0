import { STACK } from "@/lib/content";
import { Reveal } from "./Section";

const GROUP_TITLE: Record<string, string> = {
  "agentic-ai": "Agentic AI",
  retrieval: "Retrieval",
  backend: "Backend",
  languages: "Languages",
  "cloud-infra": "Cloud & infra",
  data: "Data",
  enterprise: "Enterprise",
};

/** Compact keyword block: core tools in full ink, the rest softer. */
export function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="mt-12 scroll-mt-28">
      <Reveal>
        <h3 id="stack-title" className="mono-label mb-4">
          Tech stack
        </h3>
        <dl className="divide-y divide-rule border-y border-rule">
          {STACK.map((g) => (
            <div
              key={g.group}
              className="grid grid-cols-1 gap-1 py-3 md:grid-cols-[145px_1fr] md:gap-6"
            >
              <dt className="text-[15px] font-medium">{GROUP_TITLE[g.group]}</dt>
              <dd className="text-[15px] leading-relaxed">
                {g.items.map((d, i) => (
                  <span key={d.name}>
                    <span
                      className={d.level === "core" ? "text-ink" : "text-ink-faint"}
                      title={d.note}
                    >
                      {d.name}
                    </span>
                    {i < g.items.length - 1 && <span className="text-ink-faint/50"> · </span>}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[12.5px] text-ink-faint">
          <span className="text-ink">Bright</span> = daily use · dimmed = working knowledge. Hover
          any tool for where it was used.
        </p>
      </Reveal>
    </section>
  );
}
