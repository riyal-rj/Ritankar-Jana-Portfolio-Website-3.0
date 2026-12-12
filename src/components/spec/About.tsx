import { ABSTRACT, PRINCIPLES } from "@/lib/content";
import { useMode } from "@/lib/mode";
import { Reveal, Section } from "./Section";

export function About() {
  const { mode } = useMode();
  const paras = mode === "scan" ? ABSTRACT.slice(0, 1) : ABSTRACT;

  return (
    <Section
      id="abstract"
      kicker="About"
      title={
        <>
          The part <span className="serif text-signal">after the demo.</span>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="space-y-6 text-[17.5px] leading-[1.8] text-ink-soft">
            {paras.map((p, i) => (
              <p key={i} className={i === 0 ? "text-ink" : ""}>
                {p}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <p className="mono-label">How I work</p>
          <ol className="mt-6 divide-y divide-rule border-y border-rule">
            {PRINCIPLES.map((p, i) => (
              <li key={p.k} className="py-5">
                <p className="flex items-baseline gap-4">
                  <span className="font-mono text-[12px] text-ink-faint">0{i + 1}</span>
                  <span className="text-[17px] font-medium tracking-tight text-ink">{p.title}</span>
                </p>
                {mode === "full" && (
                  <p className="mt-2 pl-9 text-[14.5px] leading-relaxed text-ink-soft">{p.body}</p>
                )}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </Section>
  );
}
