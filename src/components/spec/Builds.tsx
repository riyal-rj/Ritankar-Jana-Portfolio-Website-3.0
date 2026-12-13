import { Fragment, useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import { CASES, type FlowNode, type Stage } from "@/lib/content";

/** Compact pipeline: wrapping chips joined by wires with a travelling packet. */
function ChipFlow({ flow, loop }: { flow: Stage[]; loop?: string }) {
  const tone = (k: FlowNode["kind"]) =>
    k === "agent"
      ? "border-signal/50 text-signal"
      : k === "human"
        ? "border-ok/50 text-ok"
        : "border-rule-strong text-ink-soft";
  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-2.5">
        {flow.map((st, i) => (
          <Fragment key={i}>
            {(Array.isArray(st) ? st : [st]).map((n, j) => (
              <Fragment key={n.label}>
                {j > 0 && <span className="font-mono text-[11px] text-ink-faint">+</span>}
                <span
                  className={`rounded-full border bg-paper px-3 py-1.5 text-[12.5px] ${tone(n.kind)}`}
                  title={n.sub}
                >
                  {n.label}
                </span>
              </Fragment>
            ))}
            {i < flow.length - 1 && (
              <span className="wire w-5 shrink-0">
                <span className="packet" style={{ animationDelay: `${i * 0.5}s` }} />
              </span>
            )}
          </Fragment>
        ))}
      </div>
      {loop && <p className="mt-3 font-mono text-[11px] text-ink-faint">↺ {loop}</p>}
    </div>
  );
}

/** The role's builds, one row each: what it is, before → after, and the number that mattered. */
export function BuildRows({ ids }: { ids: string[] }) {
  const items = ids.map((id) => CASES.find((c) => c.id === id)).filter((c) => !!c);
  const [open, setOpen] = useState<string | null>(null);

  return (
    <ul className="border-t border-rule">
      {items.map((c) => {
        const on = open === c.id;
        return (
          <li key={c.id} className="border-b border-rule">
            <button
              type="button"
              aria-expanded={on}
              onClick={() => setOpen(on ? null : c.id)}
              className="group grid w-full grid-cols-1 gap-3 py-6 text-left sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6"
            >
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-2.5 text-[12.5px] text-ink-faint">
                  {c.client}
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-rule px-2.5 py-0.5 text-ink-soft">
                    <span className="live-dot !h-[5px] !w-[5px]" aria-hidden /> {c.status}
                  </span>
                </span>
                <span className="mt-2.5 block text-[18px] font-medium tracking-tight text-ink">
                  {c.title}
                  <span
                    aria-hidden
                    className="ml-2 inline-block text-[19px] text-signal transition-transform duration-300 group-hover:text-ink"
                    style={{ transform: on ? "rotate(45deg)" : "none" }}
                  >
                    +
                  </span>
                </span>
                <span className="mt-1 block text-[14.5px] text-ink-soft">
                  From {c.from} <span className="serif text-signal">→</span> {c.to}
                </span>
              </span>
              <span className="sm:text-right">
                <span className="block text-[2rem] font-semibold leading-none tracking-[-0.05em] text-signal md:text-[2.2rem]">
                  {c.metric}
                </span>
                <span className="mt-1.5 block max-w-[13rem] text-[12.5px] leading-snug text-ink-faint sm:ml-auto">
                  {c.metricLabel}
                </span>
              </span>
            </button>

            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="sheet mb-6 space-y-5 p-5 md:p-7">
                    <p className="text-[15px] leading-[1.7] text-ink">{c.problem}</p>
                    <p className="text-[15px] leading-[1.7] text-ink-soft">{c.approach}</p>
                    <ChipFlow flow={c.flow} loop={c.loop} />
                    <p className="flex flex-wrap gap-2">
                      {c.stack.map((s) => (
                        <span key={s} className="tag">
                          {s}
                        </span>
                      ))}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
