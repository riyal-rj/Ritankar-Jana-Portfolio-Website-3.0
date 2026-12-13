import { useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ROLES, type Role } from "@/lib/content";
import { useMode } from "@/lib/mode";
import { BuildRows } from "./Builds";
import { Section } from "./Section";

function ReadingMode() {
  const { mode, setMode } = useMode();
  return (
    <div className="read-mode" role="group" aria-label="Reading depth">
      {(["scan", "full"] as const).map((m) => (
        <button key={m} type="button" aria-pressed={m === mode} onClick={() => setMode(m)}>
          {m === "scan" ? "30-sec read" : "Full detail"}
        </button>
      ))}
    </div>
  );
}

function RoleDetail({ r }: { r: Role }) {
  const { mode } = useMode();
  const [all, setAll] = useState(false);
  const list =
    mode === "scan" && !all ? r.highlights.map((i) => r.achievements[i]) : r.achievements;

  return (
    <div>
      <p className="text-[13px] text-ink-faint">
        {r.when} · {r.location}
      </p>
      <h3 className="mt-3 text-[1.7rem] font-semibold leading-tight tracking-[-0.03em] text-ink md:text-[2rem]">
        {r.role}
      </h3>
      <p className="mt-2 text-[15px] text-ink-soft">
        {r.orgUrl ? (
          <a href={r.orgUrl} target="_blank" rel="noopener noreferrer" className="link text-ink">
            {r.org}
          </a>
        ) : (
          <span className="text-ink">{r.org}</span>
        )}
        <span className="text-ink-faint"> · {r.team}</span>
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {r.stack.map((tool) => (
          <span key={tool} className="tag">
            {tool}
          </span>
        ))}
      </div>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft">{r.summary}</p>

      {r.caseIds && (
        <div className="mt-10">
          <p className="mono-label">Client case studies</p>
          <div className="mt-4">
            <BuildRows ids={r.caseIds} />
          </div>
        </div>
      )}

      {r.caseIds && list.length > 0 && <p className="mono-label mt-12">Also architected</p>}
      <ul className={`${r.caseIds ? "mt-5" : "mt-8"} space-y-6`}>
        {list.map((a) => (
          <li key={a.label} className="grid grid-cols-1 gap-1.5 md:grid-cols-[200px_1fr] md:gap-8">
            <p className="text-[14px] font-medium leading-snug text-ink">
              {a.url ? (
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-1 hover:text-signal"
                >
                  {a.label}
                  <ArrowUpRight
                    className="mt-0.5 h-3 w-3 shrink-0 opacity-40 group-hover:opacity-100"
                    aria-hidden
                  />
                </a>
              ) : (
                a.label
              )}
            </p>
            <p className="text-[15px] leading-[1.7] text-ink-soft">{a.text}</p>
          </li>
        ))}
      </ul>

      {mode === "scan" && r.achievements.length > r.highlights.length && (
        <button
          type="button"
          onClick={() => setAll((v) => !v)}
          className="mt-8 text-[13.5px] text-signal hover:opacity-80"
        >
          {all
            ? "Show highlights only"
            : r.caseIds
              ? `Show ${r.achievements.length} more architected systems`
              : `Show all ${r.achievements.length} contributions`}
        </button>
      )}
    </div>
  );
}

function Brief() {
  const { mode } = useMode();
  if (mode !== "scan") return null;
  return (
    <p className="mb-8 rounded-xl bg-signal-soft p-6 leading-relaxed">
      <strong>In 30 seconds.</strong> I build agents at TCS for time-intensive banking and insurance
      work. My SWIFT agent extracts requirements with 97% precision. I led a three-person team on
      BRD-to-BDD generation, cut COBOL drafting from 12–16 hours to minutes and design multi-agent
      systems for bids. I'm open to AI, backend, SDE and FDE roles.
    </p>
  );
}

export function Experience() {
  const [active, setActive] = useState(ROLES[0].id);
  const current = ROLES.find((r) => r.id === active) ?? ROLES[0];

  return (
    <Section
      id="trace"
      kicker="Career"
      title={
        <>
          Work <span className="serif text-signal">experience</span>
        </>
      }
      aside={<ReadingMode />}
    >
      <Brief />
      {/* Desktop: role switcher + detail */}
      <div className="hidden gap-10 lg:grid lg:grid-cols-[280px_1fr] xl:gap-16">
        <div role="group" aria-label="Roles" className="sticky top-24 self-start">
          {ROLES.map((r) => {
            const on = r.id === active;
            return (
              <button
                key={r.id}
                aria-pressed={on}
                type="button"
                onClick={() => {
                  setActive(r.id);
                  const section = document.getElementById("trace");
                  if (section && section.getBoundingClientRect().top < -80)
                    section.scrollIntoView();
                }}
                className={`flex w-full items-start gap-4 border-l-2 py-5 pl-5 pr-3 text-left transition-colors ${
                  on
                    ? "border-signal text-ink bg-signal-soft"
                    : "border-rule text-ink-faint hover:text-ink-soft"
                }`}
              >
                <img
                  src={r.logo}
                  alt=""
                  className={`mt-0.5 h-8 w-8 shrink-0 rounded-lg bg-white object-contain p-1 transition ${on ? "" : "opacity-60 grayscale"}`}
                />
                <span>
                  <span className="block text-[15px] font-medium tracking-tight">{r.orgShort}</span>
                  <span className="mt-0.5 block text-[12.5px] leading-snug text-ink-faint">
                    {r.role.split(" — ")[1] ?? r.role}
                  </span>
                  <span className="mt-1 block font-mono text-[11px] text-ink-faint">{r.when}</span>
                </span>
              </button>
            );
          })}
        </div>
        <div aria-live="polite" className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <RoleDetail r={current} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile: accordion, one role open at a time */}
      <ul className="border-t border-rule lg:hidden">
        {ROLES.map((r) => {
          const on = r.id === active;
          return (
            <li key={r.id} className="border-b border-rule">
              <button
                type="button"
                aria-expanded={on}
                onClick={(event) => {
                  const button = event.currentTarget;
                  setActive(on ? "" : r.id);
                  if (!on)
                    window.setTimeout(() => {
                      if (button.getBoundingClientRect().top < 80)
                        button.scrollIntoView({ block: "start" });
                    }, 450);
                }}
                className="flex w-full scroll-mt-20 items-center gap-4 py-5 text-left"
              >
                <img
                  src={r.logo}
                  alt=""
                  className="h-9 w-9 shrink-0 rounded-lg bg-white object-contain p-1"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[16px] font-medium tracking-tight text-ink">
                    {r.orgShort}
                  </span>
                  <span className="block text-[12.5px] text-ink-faint">
                    {r.role.split(" — ")[1] ?? r.role} · {r.when}
                  </span>
                </span>
                <span
                  className="text-[20px] text-ink-faint transition-transform duration-300"
                  style={{ transform: on ? "rotate(45deg)" : "none" }}
                >
                  +
                </span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden pb-8"
                  >
                    <RoleDetail r={r} />
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
