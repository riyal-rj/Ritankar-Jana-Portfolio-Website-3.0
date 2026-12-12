import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

interface Group {
  label: string;
  items: { name: string; note: string; level: "core" | "working" | "exploring" }[];
}

// Grouped from what each role actually used — notes say where it was applied
const GROUPS: Group[] = [
  {
    label: "Agentic AI & LLMs",
    items: [
      { name: "LangGraph", note: "Multi-agent orchestration · TCS", level: "core" },
      {
        name: "GitHub Copilot custom agents",
        note: "BRD → Gherkin BDD agents · Euroclear",
        level: "core",
      },
      {
        name: "Azure AI Agent Builder",
        note: "Pega → Java multi-agent design · ING Belgium",
        level: "working",
      },
      { name: "Human-in-the-loop", note: "Plan approval gates for agent output", level: "core" },
      { name: "NLP / ML", note: "FinBERT, Transformers, PyTorch, YOLOv8", level: "working" },
    ],
  },
  {
    label: "RAG & Retrieval",
    items: [
      { name: "Qdrant", note: "Vector search for enterprise RAG", level: "core" },
      {
        name: "Hybrid retrieval & reranking",
        note: "72→90% groundedness, 5s p95",
        level: "core",
      },
      { name: "Corrective / Self-RAG", note: "Answer grading and re-retrieval", level: "working" },
      { name: "SQL routing", note: "Structured queries alongside documents", level: "working" },
    ],
  },
  {
    label: "Backend & APIs",
    items: [
      { name: "FastAPI", note: "Async Python services · TCS, Soefia", level: "core" },
      { name: "Node.js / Express", note: "Scalable APIs, microservices", level: "core" },
      { name: "Spring Boot", note: "Enterprise Java, security, JPA", level: "working" },
      { name: "REST & gRPC", note: "Service contracts, message brokers", level: "core" },
      { name: "React / Next.js", note: "Internal tools and client demos", level: "working" },
    ],
  },
  {
    label: "Languages",
    items: [
      { name: "Python", note: "Agents, RAG pipelines, APIs", level: "core" },
      { name: "Java", note: "OOP, large-scale systems, legacy targets", level: "core" },
      { name: "JavaScript / TypeScript", note: "ES6+, async, type-safe apps", level: "core" },
      { name: "C#", note: "CLM workflow expressions · Sotheby's", level: "working" },
      { name: "Apex", note: "Salesforce backend, bulkified triggers", level: "working" },
    ],
  },
  {
    label: "Cloud & Infrastructure",
    items: [
      {
        name: "Azure",
        note: "OpenAI, AI Search, Video Indexer, Container Apps",
        level: "core",
      },
      { name: "AWS", note: "ECS, S3, Amplify, Secrets Manager · Soefia", level: "working" },
      { name: "Docker", note: "Containerised services, multi-stage builds", level: "working" },
      { name: "Observability", note: "CloudWatch, production triage", level: "working" },
      { name: "Git / GitHub", note: "CI/CD, versioned workflows", level: "core" },
    ],
  },
  {
    label: "Data",
    items: [
      { name: "PostgreSQL / MySQL", note: "Relational modelling, joins, CTEs", level: "core" },
      { name: "MongoDB", note: "Schema design, aggregation", level: "core" },
      { name: "Redis", note: "Caching, real-time presence", level: "exploring" },
    ],
  },
  {
    label: "Enterprise & CLM",
    items: [
      { name: "DocuSign CLM", note: "Global workflows, 6 regions · Sotheby's", level: "core" },
      {
        name: "eForms & routing",
        note: "Conditional routing, approval chains",
        level: "core",
      },
      { name: "Ironclad CLM", note: "Contract lifecycle design", level: "working" },
      { name: "Salesforce", note: "SOQL/SOSL, Visualforce, Flows, triggers", level: "working" },
    ],
  },
];

const DOT = {
  core: "bg-foreground",
  working: "bg-accent",
  exploring: "border border-ink-soft",
} as const;

export function Stack() {
  return (
    <section id="stack" className="section scroll-mt-16 border-y border-border bg-canvas-warm">
      <div className="editorial">
        <SectionHeading
          index="05"
          eyebrow="The Stack"
          title={
            <>
              Tools, well <span className="accent-serif text-accent">used</span>.
            </>
          }
          action={
            <ul className="flex flex-wrap gap-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-foreground" /> Core
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent" /> Working
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full border border-ink-soft" /> Exploring
              </li>
            </ul>
          }
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((g, gi) => (
            <Reveal key={g.label} delay={(gi % 3) * 0.06}>
              <div className="card h-full p-6">
                <p className="eyebrow">{g.label}</p>
                <ul className="mt-4 divide-y divide-border">
                  {g.items.map((it) => (
                    <li key={it.name} className="flex items-start gap-3 py-3">
                      <span
                        className={`mt-[7px] h-2 w-2 shrink-0 rounded-full ${DOT[it.level]}`}
                        role="img"
                        aria-label={it.level}
                      />
                      <div className="min-w-0">
                        <p className="text-[15px] font-medium text-foreground">{it.name}</p>
                        <p className="mt-0.5 text-[13px] leading-snug text-ink-soft">{it.note}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
