import { ChevronDown } from "lucide-react";
import { ABSTRACT, PRINCIPLES } from "@/lib/content";
import { useMode } from "@/lib/mode";
import { Capabilities } from "./Capabilities";
import { Reveal, Section } from "./Section";
import { Stack } from "./Stack";

export function About() {
  const { mode } = useMode();

  return (
    <Section
      id="abstract"
      kicker="About"
      title={
        <>
          Beyond the <span className="serif text-signal">demo</span>
        </>
      }
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="space-y-4 text-[16.5px] leading-relaxed text-ink-soft">
            {(mode === "scan" ? ABSTRACT.slice(0, 1) : ABSTRACT).map((p, i) => (
              <p key={p} className={i === 0 ? "text-lg leading-relaxed text-ink" : ""}>
                {p}
              </p>
            ))}
          </div>
          <details className="group mt-4">
            <summary className="flex w-fit cursor-pointer list-none items-center gap-2 py-2 text-sm font-medium text-signal [&::-webkit-details-marker]:hidden">
              How I work
              <ChevronDown
                size={16}
                className="transition-transform group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <ol className="mt-2 divide-y divide-rule border-t border-rule">
              {PRINCIPLES.map((p) => (
                <li key={p.k} className="py-3">
                  <h3 className="font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{p.body}</p>
                </li>
              ))}
            </ol>
          </details>
        </Reveal>
        <Capabilities />
      </div>
      <Stack />
    </Section>
  );
}
