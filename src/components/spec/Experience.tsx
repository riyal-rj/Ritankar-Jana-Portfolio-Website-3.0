import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ROLES, type Role } from "@/lib/content";
import { useMode } from "@/lib/mode";
import { BuildRows } from "./Builds";
import { Reveal, Section } from "./Section";

const AXIS_START: [number, number] = [2025, 5];
const now = new Date();
const AXIS_END: [number, number] = [now.getFullYear(), now.getMonth() + 2];
const m = ([y, mo]: [number, number]) => y * 12 + (mo - 1);
const span = m(AXIS_END) - m(AXIS_START);
const pos = (d: [number, number]) => ((m(d) - m(AXIS_START)) / span) * 100;
const endOf = (r: Role): [number, number] => (r.end === "now" ? AXIS_END : r.end);

/** A thin timeline of every role; spans come from content.ts. */
function Timeline({ active, onPick }: { active: string; onPick: (id: string) => void }) {
  const years = [];
  for (let y = AXIS_START[0] + 1; y <= AXIS_END[0]; y++) years.push(y);
  return (
    <div className="relative mb-12 hidden h-16 md:block" aria-hidden>
      <div className="absolute inset-x-0 top-1/2 h-px bg-rule" />
      {years.map((y) => (
        <span
          key={y}
          className="absolute top-0 font-mono text-[11px] text-ink-faint"
          style={{ left: `${pos([y, 1])}%` }}
        >
          {y}
        </span>
      ))}
      {ROLES.map((r) => {
        const left = pos(r.start);
        const width = Math.max(1.5, pos(endOf(r)) - left);
        const on = r.id === active;
        return (
          <button
            key={r.id}
            type="button"
            tabIndex={-1}
            onClick={() => onPick(r.id)}
            className={`absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full transition-all ${on ? "bg-signal" : "bg-ink-faint/40 hover:bg-ink-faint"}`}
            style={{ left: `${left}%`, width: `${width}%` }}
            title={`${r.orgShort} · ${r.when}`}
          />
        );
      })}
      {(() => {
        const r = ROLES.find((x) => x.id === active) ?? ROLES[0];
        return (
          <span
            className="absolute bottom-0 whitespace-nowrap text-[12px] text-ink-soft transition-all"
            style={{ left: `${Math.min(pos(r.start), 80)}%` }}
          >
            {r.orgShort} · {r.when}
          </span>
        );
      })()}
    </div>
  );
}

function RoleDetail({ r, compact = false }: { r: Role; compact?: boolean }) {
  const { mode } = useMode();
  const [all, setAll] = useState(false);
  const list =
    mode === "scan" && !all ? r.highlights.map((i) => r.achievements[i]) : r.achievements;

  return (
    <div>
      {compact ? (
        <p className="text-[13px] text-ink-faint">{r.location}</p>
      ) : (
        <>
          <p className="text-[13px] text-ink-faint">
            {r.when} · {r.location}
          </p>
          <h3 className="mt-3 text-[1.7rem] font-semibold leading-tight tracking-[-0.03em] text-ink md:text-[2rem]">
            {r.role}
          </h3>
          <p className="mt-2 text-[15px] text-ink-soft">
            {r.orgUrl ? (
              <a
                href={r.orgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link text-ink"
              >
                {r.org}
              </a>
            ) : (
              <span className="text-ink">{r.org}</span>
            )}
            <span className="text-ink-faint"> · {r.team}</span>
          </p>
        </>
      )}

      <p className="mt-6 max-w-2xl text-[16.5px] leading-[1.75] text-ink-soft">{r.summary}</p>

      {r.caseIds && (
        <div className="mt-10">
          <p className="mono-label">Builds &amp; designs</p>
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

export function Experience() {
  const [active, setActive] = useState(ROLES[0].id);
  const current = ROLES.find((r) => r.id === active) ?? ROLES[0];

  return (
    <Section
      id="trace"
      kicker="Experience"
      title={
        <>
          Where I've <span className="serif text-signal">shipped.</span>
        </>
      }
    >
      <Reveal>
        <Timeline active={active} onPick={setActive} />
      </Reveal>

      {/* Desktop: role switcher + detail */}
      <div className="hidden gap-16 md:grid md:grid-cols-[240px_1fr]">
        <div
          role="tablist"
          aria-label="Roles"
          aria-orientation="vertical"
          className="sticky top-24 self-start"
        >
          {ROLES.map((r) => {
            const on = r.id === active;
            return (
              <button
                key={r.id}
                role="tab"
                aria-selected={on}
                type="button"
                onClick={() => setActive(r.id)}
                className={`flex w-full items-start gap-4 border-l py-4 pl-5 text-left transition-colors ${
                  on ? "border-ink text-ink" : "border-rule text-ink-faint hover:text-ink-soft"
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
        <div role="tabpanel" className="min-w-0">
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
      <ul className="border-t border-rule md:hidden">
        {ROLES.map((r) => {
          const on = r.id === active;
          return (
            <li key={r.id} className="border-b border-rule">
              <button
                type="button"
                aria-expanded={on}
                onClick={() => setActive(on ? "" : r.id)}
                className="flex w-full items-center gap-4 py-5 text-left"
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
                  <span className="block truncate text-[12.5px] text-ink-faint">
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
                    <RoleDetail r={r} compact />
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
