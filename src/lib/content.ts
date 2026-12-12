/**
 * All portfolio copy lives here, so wording can be edited without touching layout.
 * RECOMMENDATIONS are verbatim from LinkedIn — do not reword them.
 */
import logoCloudKaptan from "@/assets/logos/cloudkaptan.png";
import logoIndependent from "@/assets/logos/independent.png";
import logoTCS from "@/assets/logos/tcs.png";
import photoAbhirup from "@/assets/rec-abhirup.webp";
import photoShubhang from "@/assets/rec-shubhang.webp";

export const LINKS = {
  email: "ritankar.jana.official@gmail.com",
  github: "https://github.com/riyal-rj",
  linkedin: "https://www.linkedin.com/in/riyal-rj/",
  linkedinRecs: "https://www.linkedin.com/in/riyal-rj/details/recommendations/",
  x: "https://x.com/jana_ritankar",
  leetcode: "https://leetcode.com/u/logiknest-RJ/",
};

export const OPEN_TO = [
  { short: "AI Engineer", full: "AI Engineer" },
  { short: "Backend Engineer", full: "Backend Engineer" },
  { short: "SDE", full: "Software Development Engineer" },
  { short: "FDE", full: "Forward Deployed Engineer" },
];

export const CLIENTS = [
  {
    name: "Euroclear",
    sector: "Financial market infrastructure",
    via: "TCS",
    url: "https://www.euroclear.com",
  },
  { name: "ING Belgium", sector: "Banking", via: "TCS", url: "https://www.ing.be" },
  { name: "AG Insurance", sector: "Insurance", via: "TCS", url: "https://www.aginsurance.be" },
  {
    name: "Sotheby's",
    sector: "Auction house · Art & luxury",
    via: "CloudKaptan",
    url: "https://www.sothebys.com",
  },
];

/* ---------------------------------------------------------------- §1 Abstract */

export const ABSTRACT = [
  "Most AI demos break the moment they meet a regulator, a legacy system or a real user. My work is the part after the demo: making agentic systems precise enough, fast enough and auditable enough that banks and insurers put them into daily use.",
  "I work end to end — scoping with domain and enterprise architects, designing and costing the system, building it, then making the business case to client leadership. I'm happiest where backend engineering meets applied AI: the contracts, queues and evals that turn a clever prototype into something a team relies on.",
  "Off the clock: system design notes and low-level design problems in Java.",
];

export const PRINCIPLES = [
  {
    k: "P-01",
    title: "Measure before you claim",
    body: "Every system ships with an eval — extraction precision, groundedness, p95 latency, time saved per task. If it can't be measured, it isn't done.",
  },
  {
    k: "P-02",
    title: "Agents propose, humans approve",
    body: "In regulated domains, anything that writes is gated. Generation plans are reviewed before a single file or document is produced.",
  },
  {
    k: "P-03",
    title: "Adoption is the metric",
    body: "A PoC no team uses is a failed PoC. I design for the workflow people already have, then prove ROI in their numbers.",
  },
  {
    k: "P-04",
    title: "Boring infrastructure, sharp outcomes",
    body: "Queues, retries, versioned configs, observability. Reliability is a feature the user never notices — until it's missing.",
  },
];

/* ------------------------------------------------------------------ §3 Trace */

export type Achievement = { label: string; text: string; url?: string };

export interface Role {
  id: string;
  when: string;
  /** Span on the timeline, as [year, month(1–12)]. */
  start: [number, number];
  end: [number, number] | "now";
  role: string;
  team: string;
  org: string;
  orgShort: string;
  orgUrl?: string;
  location: string;
  summary: string;
  clients?: string[];
  achievements: Achievement[];
  /** Indices of achievements shown in 30-second scan mode. */
  highlights: number[];
  /** Case ids (from CASES) shown as build rows inside this role. */
  caseIds?: string[];
  stack: string[];
  logo?: string;
}

export const ROLES: Role[] = [
  {
    id: "tcs",
    when: "May 2026 — Present",
    start: [2026, 5],
    end: "now",
    role: "Systems Engineer — AI Engineer",
    team: "BFSI & Fintech",
    org: "Tata Consultancy Services (TCS)",
    orgShort: "TCS",
    orgUrl: "https://www.tcs.com",
    location: "Kolkata, West Bengal, India · Remote",
    summary:
      "I embed with TCS account teams, find their highest-effort work and build agents for it — then make the case for client-approved AI licences. For client requests and TCS bids I architect the AI solution, often widening a single-agent ask into a multi-agent design, and hand reference builds to in-client engineers.",
    clients: ["Euroclear Bank", "ING Belgium", "AG Insurance"],
    achievements: [
      {
        label: "AI testing ecosystem · 5 agents",
        text: "A testing system that runs as two parallel tracks. In the first, M365 Copilot agents carry business requirements all the way to test scenarios, through each intermediate document (BSR → SR in Given/When/Then → TDS), with two-way traceability so every test links back to its requirement. In the second, an agent merges BRDs, SharePoint, Teams and Outlook into one Markdown knowledge base that the other agents work from.",
      },
      {
        label: "Atelier · architecture-document agent",
        text: "Helps client architects produce their final deliverable, the Solution Architecture Document, and is being built with them on M365 Copilot Agent Builder. It reads the project's SharePoint documents, sorts them into 6 domains, flags what's missing and asks the architects targeted questions until they approve a context pack. From that it drafts the C4 L1/L2 diagrams, the non-functional requirements and a validation report. Result: 30% less effort to produce the Solution Architecture Document.",
      },
    ],
    highlights: [],
    caseIds: ["swift", "bdd", "cobol", "pega"],
    stack: [
      "GitHub Copilot custom agents",
      "M365 Copilot Agent Builder",
      "Azure GraphRAG",
      "Python",
    ],
    logo: logoTCS,
  },
  {
    id: "ck-clm",
    when: "Dec 2025 — May 2026",
    start: [2025, 12],
    end: [2026, 5],
    role: "Software Engineer Trainee — DocuSign CLM & Workflow Engineer",
    team: "Enterprise Workflows",
    org: "CloudKaptan Consultancy Services",
    orgShort: "CloudKaptan",
    orgUrl: "https://www.cloudkaptan.com",
    location: "Kolkata, India",
    summary:
      "Owned Sotheby's DocuSign CLM platform end to end across six global sale rooms, including Private Sale automation and regression QA, and advised Product Managers and VPs on CLM platform choice (Ironclad vs DocuSign) and test-automation strategy.",
    clients: ["Sotheby's"],
    achievements: [
      {
        label: "Global CLM rollout",
        url: "https://www.sothebys.com",
        text: "Led multi-region DocuSign CLM deployments across London, New York, Geneva, Milan, Hong Kong and Zurich, standardising Consignment, NDA and Private Sale workflows so every sale room runs one compliant contract process while still meeting regional requirements.",
      },
      {
        label: "Workflow architecture & SAP",
        text: "Designed the core workflow architecture — conditional routing, advanced eForm logic and multi-level approval chains — and integrated SAP so client and transaction data stays consistent across the whole contract lifecycle.",
      },
      {
        label: "Git-based change management",
        text: "Introduced GitHub versioning for workflow JSON configs and C# scripts with a Dev/UAT/Prod environment strategy and repository layout — giving the team traceability, safe rollbacks, parallel work and structured change management for the first time.",
      },
      {
        label: "Workflow performance",
        text: "Re-engineered heavy workflows by replacing large monolithic C# expression scripts with native loop steps and reusable components, reducing execution complexity, speeding up runs and making workflows far easier to extend.",
      },
      {
        label: "Production RCA",
        text: "Led production debugging and root-cause postmortems on workflow and integration failures, shipping system-level fixes instead of patches.",
      },
    ],
    highlights: [0, 1, 2],
    stack: ["DocuSign CLM", "C#", "SAP integration", "eForms", "GitHub", "Ironclad"],
    logo: logoCloudKaptan,
  },
  {
    id: "ck-sf",
    when: "Nov 2025 — Dec 2025",
    start: [2025, 11],
    end: [2025, 12],
    role: "Software Engineer Trainee — Salesforce Developer",
    team: "Internal platform",
    org: "CloudKaptan Consultancy Services",
    orgShort: "CloudKaptan",
    orgUrl: "https://www.cloudkaptan.com",
    location: "Kolkata, India",
    summary:
      "Engineered a Salesforce backend, Visualforce CRM interfaces and Flow-based automation for an internal CloudKaptan project, built to stay performant within governor limits.",
    achievements: [
      {
        label: "Bulkified trigger framework",
        text: "Built bulkified Apex trigger frameworks with optimised SOQL/SOSL queries to process high-volume transactions within Salesforce governor limits.",
      },
      {
        label: "Test coverage",
        text: "Reached 85%+ Apex code coverage through deliberate test-class design, unblocking confident production deployments.",
      },
    ],
    highlights: [0, 1],
    stack: ["Apex", "SOQL/SOSL", "Visualforce", "Flows"],
    logo: logoCloudKaptan,
  },
  {
    id: "soefia",
    when: "Jun 2025 — Aug 2025",
    start: [2025, 6],
    end: [2025, 8],
    role: "Software Engineer · Intern",
    team: "Platform & reliability",
    org: "Soefia Education Incorporated",
    orgShort: "Soefia",
    location: "Remote · USA",
    summary:
      "Owned reliability and infrastructure work on a multi-tenant AWS learning platform, hardening APIs with targeted pytest suites, with zero customer-impacting outages.",
    achievements: [
      {
        label: "Multi-tenant AWS",
        text: "Co-deployed a multi-tenant AWS architecture: ECS task definitions, per-tenant S3 isolation, AWS Amplify namespaces and Secrets Manager-backed credential rotation.",
      },
      {
        label: "Production triage",
        text: "Triaged and resolved 30+ production issues through structured functional testing and root-cause reporting, accelerating release cadence.",
      },
    ],
    highlights: [0, 1],
    stack: ["AWS ECS", "S3", "Amplify", "Secrets Manager", "pytest"],
    logo: logoIndependent,
  },
];

/* ----------------------------------------- Builds (shown inside the TCS role) */

export type NodeKind = "input" | "agent" | "store" | "human" | "output" | "service";
export interface FlowNode {
  label: string;
  sub?: string;
  kind: NodeKind;
}
/** A stage is one node, or several nodes running in parallel. */
export type Stage = FlowNode | FlowNode[];

export interface CaseFile {
  id: string;
  code: string;
  client: string;
  title: string;
  problem: string;
  approach: string;
  flow: Stage[];
  loop?: string;
  /** "From X → To Y" headline, plus one oversized metric. */
  from: string;
  to: string;
  metric: string;
  metricLabel: string;
  status: string;
  outcomes: { v: string; k: string }[];
  stack: string[];
}

export const CASES: CaseFile[] = [
  {
    id: "swift",
    code: "CF-01",
    client: "Euroclear Bank",
    from: "3–4 days of analyst reading",
    to: "under 30 minutes",
    metric: "97%",
    metricLabel: "extraction precision on 100+ page SWIFT specs",
    status: "Built",
    title: "SWIFT requirements-extraction agent",
    problem:
      "Every change meant analysts reading 100+ page SWIFT specifications by hand to pull out what actually changed.",
    approach:
      "An extraction agent reads the full specification and returns structured requirements; the analyst reviews and signs off instead of transcribing.",
    flow: [
      { label: "SWIFT spec", sub: "100+ pages", kind: "input" },
      { label: "Extraction agent", sub: "97% precision", kind: "agent" },
      { label: "Structured requirements", kind: "output" },
      { label: "Analyst review", kind: "human" },
    ],
    outcomes: [],
    stack: ["LLM agents", "Document parsing", "Python"],
  },
  {
    id: "bdd",
    code: "CF-02",
    client: "Euroclear Bank",
    from: "mixed-format BRDs",
    to: "tester-approved Gherkin",
    metric: "~25 min",
    metricLabel: "per BRD, re-running only changed sections",
    status: "Built · led a 3-member team",
    title: "BRD-to-BDD agent",
    problem:
      "Business requirements arrived as mixed documents with conflicts between them, and testers wrote BDD features from scratch for every change.",
    approach:
      "I proposed it and led a 3-member team. A deterministic Python pipeline normalises every input to Markdown and resolves conflicts; a GitHub Copilot custom agent then generates Gherkin features for tester approval. Only changed sections are regenerated.",
    flow: [
      { label: "BRDs", sub: "mixed inputs", kind: "input" },
      { label: "Python pipeline", sub: "normalise · resolve conflicts", kind: "service" },
      { label: "Copilot custom agent", sub: "generate Gherkin", kind: "agent" },
      { label: "Tester approval", kind: "human" },
      { label: ".feature files", kind: "output" },
    ],
    outcomes: [],
    stack: ["GitHub Copilot custom agents", "Python", "Gherkin / BDD", "Markdown"],
  },
  {
    id: "cobol",
    code: "CF-03",
    client: "AG Insurance",
    from: "hand-written COBOL",
    to: "a template-constrained first draft",
    metric: "12–16 h → min",
    metricLabel: "first-draft coding time, before engineer review",
    status: "Built",
    title: "Template-constrained COBOL generation",
    problem:
      "New mainframe programs were written by hand from requirements and copybooks: slow, repetitive work for scarce COBOL engineers.",
    approach:
      "Generation is constrained by approved templates so the output follows house structure. Engineers review a draft instead of writing from a blank screen.",
    flow: [
      [
        { label: "Requirements", kind: "input" },
        { label: "Copybooks", kind: "input" },
      ],
      { label: "Generation agent", sub: "template-constrained", kind: "agent" },
      { label: "COBOL first draft", kind: "output" },
      { label: "Engineer review", kind: "human" },
    ],
    outcomes: [],
    stack: ["LLM code generation", "COBOL", "Templates"],
  },
  {
    id: "pega",
    code: "CF-04",
    client: "ING Belgium",
    from: "isolated chunks",
    to: "whole dependency chains",
    metric: "~250K",
    metricLabel: "Pega XML rules modelled as a dependency graph",
    status: "Architected & costed",
    title: "Azure GraphRAG for Pega-to-Java reverse engineering",
    problem:
      "Business logic was spread across roughly 200K–250K Pega XML rules. Plain chunk-based retrieval hands a model fragments, never the full chain a rule depends on.",
    approach:
      "Model the rules as a dependency graph so the LLM retrieves whole dependency chains to extract logic and generate Java. Costed end to end, with a GitHub Copilot alternative.",
    flow: [
      { label: "Pega XML export", sub: "~200K–250K rules", kind: "input" },
      { label: "Rule-dependency graph", sub: "Azure GraphRAG", kind: "store" },
      { label: "Chain retrieval", sub: "whole dependency chains", kind: "service" },
      { label: "LLM", sub: "extract logic", kind: "agent" },
      { label: "Java", kind: "output" },
    ],
    outcomes: [],
    stack: ["Azure", "GraphRAG", "Graph DB", "LLM", "Java"],
  },
];

/* ------------------------------------------------------------- §5 Peer review */

export interface Recommendation {
  name: string;
  title: string;
  company: string;
  photo?: string;
  relationship: string;
  workedAt: string;
  workedAtUrl?: string;
  date: string;
  text: string;
}

// Verbatim from LinkedIn — keep the original wording.
export const RECOMMENDATIONS: Recommendation[] = [
  {
    name: "Abhirup",
    title: "Executive",
    company: "KPMG Global Services",
    photo: photoAbhirup,
    relationship: "Worked with Ritankar on the same team",
    workedAt: "RBI HaRBInger 2024",
    date: "August 3, 2026",
    text: "Ritankar has always been an excellent student, great learner and most importantly, a consistent hard worker. We have worked together as a team during HarBinger 2024, a FinTech hackathon organized by RBI and I can attest to the fact that he has great enthusiasm and terrific research skills. These, when combined with his technically proficiency, makes him an ideal team player.\nHe is an extremely reliable resource under challenging circumstances. I highly recommend him and sincerely wish him all the best.",
  },
  {
    name: "Shubhang Sharma",
    title: "Senior Software Engineer",
    company: "CloudKaptan Consultancy Services",
    photo: photoShubhang,
    relationship: "Managed Ritankar directly",
    workedAt: "CloudKaptan Consultancy Services",
    workedAtUrl: "https://www.cloudkaptan.com",
    date: "May 21, 2026",
    text: "I had the opportunity to work closely with Ritankar Jana, and it was great seeing his growth throughout the journey. He consistently showed a strong willingness to learn, take ownership, and adapt quickly to new challenges.\n\nHis dedication, positive attitude, and ability to collaborate with the team made him a valuable contributor. What stood out the most was his problem-solving mindset and eagerness to improve with every task he handled.\n\nI'm confident that he will continue to grow professionally and be an asset to any team he becomes a part of. Wishing him the very best for the future.",
  },
];

/* ------------------------------------------------------------ §6 Dependencies */

export type Level = "core" | "working" | "exploring";
export interface Dep {
  name: string;
  note: string;
  level: Level;
}
export const STACK: { group: string; items: Dep[] }[] = [
  {
    group: "agentic-ai",
    items: [
      { name: "LangGraph", note: "Multi-agent orchestration", level: "core" },
      {
        name: "GitHub Copilot custom agents",
        note: "BRD → Gherkin BDD agents · Euroclear",
        level: "core",
      },
      { name: "Human-in-the-loop", note: "Plan-approval gates on agent output", level: "core" },
      {
        name: "M365 Copilot Agent Builder",
        note: "Atelier and testing agents · TCS",
        level: "working",
      },
      { name: "NLP / ML", note: "FinBERT, Transformers, PyTorch, YOLOv8", level: "working" },
    ],
  },
  {
    group: "retrieval",
    items: [
      { name: "GraphRAG", note: "Rule-dependency retrieval · Pega → Java", level: "core" },
      { name: "Qdrant", note: "Vector search", level: "core" },
      {
        name: "Hybrid retrieval + reranking",
        note: "Dense + keyword retrieval with reranking",
        level: "core",
      },
      { name: "Corrective / Self-RAG", note: "Answer grading and re-retrieval", level: "working" },
      { name: "SQL routing", note: "Structured queries alongside documents", level: "working" },
    ],
  },
  {
    group: "backend",
    items: [
      { name: "FastAPI", note: "Async Python services · TCS, Soefia", level: "core" },
      { name: "Node.js / Express", note: "APIs and microservices", level: "core" },
      { name: "REST + gRPC", note: "Service contracts, Protocol Buffers", level: "core" },
      { name: "Spring Boot", note: "Enterprise Java, security, JPA", level: "working" },
      { name: "RabbitMQ", note: "Async messaging between services", level: "working" },
      { name: "React / Next.js", note: "Internal tools and client demos", level: "working" },
    ],
  },
  {
    group: "languages",
    items: [
      { name: "Python", note: "Agents, RAG pipelines, APIs", level: "core" },
      { name: "Java", note: "OOP, LLD, large-scale systems", level: "core" },
      { name: "TypeScript / JavaScript", note: "Type-safe services and apps", level: "core" },
      { name: "C#", note: "CLM workflow expressions · Sotheby's", level: "working" },
      { name: "Apex", note: "Salesforce backend, bulkified triggers", level: "working" },
    ],
  },
  {
    group: "cloud-infra",
    items: [
      { name: "Azure", note: "OpenAI, AI Search, Video Indexer, Container Apps", level: "core" },
      { name: "Git / GitHub", note: "CI/CD, versioned workflow configs", level: "core" },
      { name: "AWS", note: "ECS, S3, Amplify, Secrets Manager · Soefia", level: "working" },
      { name: "Docker", note: "Containerised services, multi-stage builds", level: "working" },
      { name: "Observability", note: "CloudWatch, structured logging, triage", level: "working" },
    ],
  },
  {
    group: "data",
    items: [
      { name: "PostgreSQL / MySQL", note: "Relational modelling, CTEs", level: "core" },
      { name: "MongoDB", note: "Schema design, aggregation", level: "core" },
      { name: "Graph databases", note: "Rule-dependency modelling", level: "working" },
      { name: "Redis", note: "Caching, real-time presence", level: "exploring" },
    ],
  },
  {
    group: "enterprise",
    items: [
      { name: "DocuSign CLM", note: "Workflow architecture · Sotheby's", level: "core" },
      { name: "eForms + routing", note: "Conditional routing, approval chains", level: "core" },
      { name: "SAP integration", note: "Client and transaction data sync", level: "working" },
      { name: "Salesforce", note: "SOQL/SOSL, Visualforce, Flows", level: "working" },
      { name: "Ironclad CLM", note: "Platform evaluation", level: "working" },
    ],
  },
];

/* ------------------------------------------------------- §7 Side projects */

export interface Repo {
  kind: string;
  title: string;
  tagline: string;
  when: string;
  detail: string;
  tags: string[];
  metric?: string;
  url?: string;
  top?: boolean;
}

export const REPOS: Repo[] = [
  {
    kind: "distributed",
    title: "whispr",
    tagline: "Real-time chat on event-driven microservices",
    when: "2025",
    detail:
      "Node.js microservices communicating asynchronously over RabbitMQ, Redis for presence and caching, MongoDB for persistence, packaged for an AWS deploy.",
    tags: ["Node.js", "RabbitMQ", "Redis", "MongoDB", "AWS"],
    url: "https://github.com/riyal-rj/whisper",
    top: true,
  },
  {
    kind: "ai · full-stack",
    title: "email-generator",
    tagline: "Context-aware AI replies inside Gmail",
    when: "2025",
    detail:
      "Spring Boot service on the Gemini API with a React + shadcn/ui client and a Chrome extension that injects reply suggestions directly into the Gmail compose view.",
    tags: ["Spring Boot", "Gemini API", "React", "Chrome Extension"],
    url: "https://github.com/riyal-rj/email-generator",
    top: true,
  },
  {
    kind: "ai · fintech",
    title: "stokis-ai",
    tagline: "Sentiment-aware stock forecasting",
    when: "2024 — 2025",
    detail:
      "CNN-BiLSTM forecasting fused with FinBERT market sentiment and technical indicators, served through FastAPI with a Next.js front end and CrewAI agents.",
    tags: ["CNN-BiLSTM", "FinBERT", "FastAPI", "Next.js", "CrewAI"],
    metric: "93%+ accuracy",
    url: "https://github.com/riyal-rj/Stock-Price-Prediction-and-Forecasting",
    top: true,
  },
  {
    kind: "hackathon · cv",
    title: "trinayan",
    tagline: "Currency recognition for the visually impaired · RBI HaRBInger 2024",
    when: "2024",
    detail:
      "Real-time banknote detection with YOLOv8 and Vision Transformers, with audio feedback for accessibility. Built for the Reserve Bank of India's HaRBInger 2024 hackathon.",
    tags: ["YOLOv8", "Vision Transformers", "Accessibility"],
    metric: "95%+ accuracy",
    url: "https://github.com/riyal-rj/identifier",
    top: true,
  },
  {
    kind: "ai · rag",
    title: "webmeanything",
    tagline: "RAG document assistant",
    when: "2024",
    detail:
      "Semantic search and contextual answer synthesis over FAISS vector indexes with Groq LPU inference, improving retrieval efficiency by ~85–90%.",
    tags: ["RAG", "FAISS", "Groq", "Streamlit"],
    metric: "~85–90% faster retrieval",
  },
  {
    kind: "full-stack",
    title: "gradgyhub",
    tagline: "Electronics marketplace",
    when: "2024",
    detail:
      "Redis-cached product reads for low latency, JWT authentication, Stripe checkout and Cloudinary media pipelines, with a Zustand + Framer Motion client.",
    tags: ["Node.js", "Redis", "Stripe", "JWT"],
  },
  {
    kind: "backend · security",
    title: "auth-service",
    tagline: "Token-driven authentication backend",
    when: "2024",
    detail:
      "Signup, login, logout, email verification and password reset on HTTP-only JWT cookies, with Nodemailer-backed token workflows.",
    tags: ["Node.js", "Express", "MongoDB", "JWT"],
  },
  {
    kind: "ai · voice",
    title: "lingua-ai",
    tagline: "Conversational English tutor",
    when: "2024",
    detail:
      "Real-time speech interaction with Llama 3.1 responses and Deepgram speech-to-text, plus adaptive feedback on pronunciation and fluency.",
    tags: ["Llama 3.1", "Deepgram", "STT"],
  },
];

export const WRITING = [
  {
    title: "Demystifying gRPC for Microservices",
    detail:
      "Protocol Buffers, streaming RPC patterns, HTTP/2 internals and API Gateway integration.",
    tags: ["gRPC", "HTTP/2"],
    when: "2025",
  },
  {
    title: "Distributed Logging with Winston",
    detail:
      "Structured logging, multi-transport pipelines, error stack tracing and performance profiling in Node.js.",
    tags: ["Observability", "Node.js"],
    when: "2025",
  },
];

/* ---------------------------------------------------------------- §8 Education */

export const EDUCATION = [
  {
    when: "2021 — 2025",
    school: "Academy of Technology, Hooghly, West Bengal",
    stream: "B.Tech · Computer Science & Engineering",
    detail:
      "Algorithms, operating systems, DBMS and computer networks, alongside self-driven work in distributed backends and applied AI.",
    marks: "CGPA 8.92 / 10",
  },
  {
    when: "2018 — 2020",
    school: "W.W.A. Cossipore English School, Kolkata",
    stream: "Higher Secondary · ISC · Science (PCM + CS)",
    detail:
      "Physics, Chemistry and Mathematics with Computer Science — first serious exposure to programming.",
    marks: "89.5%",
  },
  {
    when: "2006 — 2018",
    school: "W.W.A. Cossipore English School, Kolkata",
    stream: "Secondary · ICSE",
    detail: "The academic foundation everything since has been built on.",
    marks: "90.8%",
  },
];
