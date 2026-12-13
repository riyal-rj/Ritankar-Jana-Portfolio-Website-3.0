import { useEffect, useState, type ReactNode } from "react";
import { m as motion, useReducedMotion } from "framer-motion";
import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

/* ---- mini visuals ------------------------------------------------------- */

function AgentGraph() {
  const reduced = useReducedMotion();
  const nodes = [
    { x: 20, y: 60, l: "plan" },
    { x: 100, y: 22, l: "retrieve" },
    { x: 100, y: 98, l: "tools" },
    { x: 180, y: 60, l: "review" },
    { x: 255, y: 60, l: "act" },
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [3, 4],
  ];
  return (
    <svg viewBox="0 0 280 120" className="h-full w-full" aria-hidden>
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="var(--rule-strong)"
          className="dash"
        />
      ))}
      {nodes.map((n, i) => (
        <g key={n.l}>
          <motion.circle
            cx={n.x}
            cy={n.y}
            r="5"
            fill={i === 3 ? "var(--ok)" : i === 4 ? "var(--signal)" : "var(--ink-soft)"}
            animate={reduced ? undefined : { opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 }}
          />
          <text
            x={n.x}
            y={n.y + (n.y > 60 ? 20 : n.y < 60 ? -11 : 20)}
            textAnchor="middle"
            className="fill-[var(--ink-faint)] font-mono text-[9px]"
          >
            {n.l}
          </text>
        </g>
      ))}
    </svg>
  );
}

function RetrievalBars() {
  const rows = [0.92, 0.81, 0.66, 0.31];
  return (
    <div className="flex h-full flex-col justify-center gap-2" aria-hidden>
      {rows.map((v, i) => (
        <div key={i} className="flex items-center gap-3 font-mono text-[10px] text-ink-faint">
          <span className="w-12">chunk {i + 1}</span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-sunk">
            <motion.div
              className={`h-full rounded-full ${i < 3 ? "bg-signal" : "bg-ink-faint/40"}`}
              initial={{ width: 0 }}
              whileInView={{ width: `${v * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          <span className={`w-8 text-right ${i < 3 ? "text-ink" : ""}`}>{v.toFixed(2)}</span>
        </div>
      ))}
      <p className="font-mono text-[10px] text-ok">rerank → top-3 · grounded ✓</p>
    </div>
  );
}

function LatencyTrace() {
  const pts = [38, 42, 35, 50, 44, 40, 62, 41, 37, 45, 39, 48, 36, 43, 40, 55, 38, 41];
  const w = 280;
  const h = 100;
  const d = pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${(i / (pts.length - 1)) * w},${h - p}`)
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h + 10}`} className="h-full w-full" aria-hidden>
      <line
        x1="0"
        x2={w}
        y1={h - 60}
        y2={h - 60}
        stroke="var(--signal)"
        strokeOpacity="0.6"
        className="dash"
      />
      <text x={w} y={h - 64} textAnchor="end" className="fill-[var(--signal)] font-mono text-[9px]">
        p95 budget
      </text>
      <motion.path
        d={d}
        fill="none"
        stroke="var(--ink-soft)"
        strokeWidth="1.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
    </svg>
  );
}

/** Discovery → delivery: the active stage advances on a loop. */
const STAGES = [
  { k: "Listen", v: "what slows the team down" },
  { k: "Map", v: "process, data and constraints" },
  { k: "Design", v: "AI or backend, whichever fits" },
  { k: "Propose", v: "architecture, cost and value" },
  { k: "Deliver", v: "build, hand over, measure" },
];
function ClientJourney() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setI((v) => (v + 1) % STAGES.length), 1600);
    return () => clearInterval(t);
  }, [reduced]);
  const pct = (i / (STAGES.length - 1)) * 80;
  return (
    <div className="flex h-full flex-col justify-center gap-4" aria-hidden>
      <div className="relative grid grid-cols-5">
        <div className="absolute inset-x-[10%] top-[5px] h-px bg-rule-strong" />
        <motion.div
          className="absolute left-[10%] top-[5px] h-px bg-signal"
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />
        {STAGES.map((st, k) => (
          <div key={st.k} className="relative z-10 flex flex-col items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full border transition-colors duration-300 ${
                k <= i ? "border-signal bg-signal" : "border-rule-strong bg-paper"
              }`}
            />
            <span className={`font-mono text-[10px] ${k === i ? "text-ink" : "text-ink-faint"}`}>
              {st.k}
            </span>
          </div>
        ))}
      </div>
      <motion.p
        key={i}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center font-mono text-[11.5px] text-signal"
      >
        {STAGES[i].v}
      </motion.p>
    </div>
  );
}

/* ---- section ------------------------------------------------------------ */

const CAPS: { no: string; title: string; body: string; tags: string[]; visual: ReactNode }[] = [
  {
    no: "01",
    title: "Agentic systems",
    body: "Multi-agent workflows that plan, call tools and stop for human approval before anything is written, often grown from a single-agent request into a multi-agent design.",
    tags: ["Copilot agents", "M365 Agent Builder", "HITL"],
    visual: <AgentGraph />,
  },
  {
    no: "02",
    title: "Retrieval & GraphRAG",
    body: "Retrieval that follows structure: dependency graphs so a model sees whole chains instead of isolated chunks, plus hybrid search and reranking.",
    tags: ["GraphRAG", "Hybrid search", "Reranking"],
    visual: <RetrievalBars />,
  },
  {
    no: "03",
    title: "Backend & distributed systems",
    body: "Async services, gRPC and message brokers, relational and vector stores, containerised on Azure and AWS, with latency budgets and observability.",
    tags: ["FastAPI", "gRPC", "RabbitMQ"],
    visual: <LatencyTrace />,
  },
  {
    no: "04",
    title: "Client discovery & solution design",
    body: "Sitting with clients to understand the business before the technology, then designing and proposing the AI or backend solution that fits (architecture, cost and value) and delivering it.",
    tags: ["Discovery", "Solution design", "Proposals"],
    visual: <ClientJourney />,
  },
];

export function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="scroll-mt-28">
      <h3 id="capabilities-title" className="mono-label mb-4">
        What I do
      </h3>
      <Accordion.Root
        type="single"
        collapsible
        className="divide-y divide-rule border-y border-rule"
      >
        {CAPS.map((c) => (
          <Accordion.Item key={c.no} value={c.no}>
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center gap-4 py-4 text-left text-[17px] font-medium tracking-tight hover:text-signal data-[state=open]:text-signal">
                <span className="font-mono text-xs text-ink-faint">{c.no}</span>
                {c.title}
                <Plus
                  size={18}
                  aria-hidden
                  className="ml-auto shrink-0 transition-transform group-data-[state=open]:rotate-45"
                />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="pb-5">
              <p className="text-[15px] leading-relaxed text-ink-soft">{c.body}</p>
              <div className="my-4 h-32 rounded-xl border border-rule bg-sheet p-4">{c.visual}</div>
              <div className="flex flex-wrap gap-1.5">
                {c.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  );
}
