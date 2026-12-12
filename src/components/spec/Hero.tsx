import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import profile from "@/assets/profile.webp";
import { CLIENTS, LINKS, OPEN_TO } from "@/lib/content";
import { useMode } from "@/lib/mode";
import { ModeSwitch } from "./Masthead";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Each word arrives out of focus and sharpens into place. */
function Words({
  text,
  className = "",
  start = 0,
}: {
  text: string;
  className?: string;
  start?: number;
}) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <motion.span
          key={i}
          className={`inline-block ${className}`}
          initial={{ opacity: 0, y: "0.35em", filter: "blur(14px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: EASE, delay: start + i * 0.07 }}
        >
          {w}&nbsp;
        </motion.span>
      ))}
    </>
  );
}

const fade = (d: number) => ({
  initial: { opacity: 0, y: 16, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 1, ease: EASE, delay: d },
});

export function Hero() {
  const { mode } = useMode();

  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[620px] w-[620px] rounded-full opacity-[0.13] blur-[140px]"
        style={{ background: "var(--signal)" }}
      />
      <div className="wrap relative">
        <motion.div {...fade(0)} className="flex flex-wrap items-center justify-between gap-4">
          <p className="mono-label flex items-center gap-3">
            <span className="h-px w-6 bg-signal" aria-hidden /> Backend &amp; AI Engineer — BFSI
            &amp; Fintech
          </p>
          <p className="inline-flex items-center gap-2 rounded-full border border-rule px-3 py-1 text-[12.5px] text-ink-soft">
            <span className="live-dot" aria-hidden /> Open to roles · Kolkata, IN
          </p>
        </motion.div>

        <h1 className="mt-10 text-[clamp(3.4rem,10.5vw,10rem)] font-semibold leading-[0.9] tracking-[-0.055em] text-ink">
          <Words text="Agentic AI," />
          <br />
          <Words text="built to be" start={0.15} />
          <Words text="trusted." className="serif font-light text-signal" start={0.4} />
        </h1>

        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <motion.div {...fade(0.6)} className="max-w-2xl">
            <p className="text-[18px] leading-relaxed text-ink-soft md:text-[20px]">
              I'm <span className="text-ink">Ritankar Jana</span>, Systems Engineer and AI Engineer
              at TCS. I design agentic workflows, enterprise RAG and the backends beneath them for
              European banks and insurers, and measure them in precision, latency and hours given
              back.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#trace" className="btn btn-primary">
                See my work <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#contact" className="btn btn-ghost">
                Let's talk
              </a>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link ml-2 text-[14px] text-ink-soft hover:text-ink"
              >
                LinkedIn ↗
              </a>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {OPEN_TO.map((r) => (
                <span key={r.short} className="tag" title={r.full}>
                  {r.short}
                </span>
              ))}
              <span className="ml-auto pl-2">
                <ModeSwitch />
              </span>
            </div>
          </motion.div>

          <motion.figure {...fade(0.75)} className="relative w-44 md:w-56">
            <img
              src={profile}
              alt="Portrait of Ritankar Jana"
              width={800}
              height={1000}
              fetchPriority="high"
              className="aspect-[4/5] w-full rounded-2xl object-cover grayscale-[40%] transition duration-700 hover:grayscale-0"
            />
            <figcaption className="mt-3 font-mono text-[11px] text-ink-faint">
              Kolkata · IST (UTC+5:30)
            </figcaption>
          </motion.figure>
        </div>

        {mode === "scan" && (
          <div className="mt-10 max-w-3xl rounded-2xl border border-signal/30 bg-signal-soft p-6 text-[15px] leading-relaxed text-ink">
            <span className="font-medium text-signal">In 30 seconds.</span> Backend and AI engineer
            at TCS who embeds with account teams and builds agents for their highest-effort work:
            SWIFT spec extraction at 97% precision, BRD-to-BDD generation, and COBOL first drafts in
            minutes instead of 12–16 hours. Architects multi-agent solutions for bids. Open to AI,
            Backend, SDE and FDE roles.
          </div>
        )}
      </div>

      <motion.div {...fade(0.9)} className="wrap mt-16">
        <div className="flex flex-col gap-5 border-t border-rule pt-8 md:flex-row md:items-center md:justify-between">
          <p className="mono-label">Clients I've shipped for, directly</p>
          <ul className="flex flex-wrap gap-x-9 gap-y-3">
            {CLIENTS.map((c) => (
              <li key={c.name}>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${c.sector} · via ${c.via}`}
                  className="text-[1.25rem] font-semibold tracking-[-0.03em] text-ink-soft transition-colors hover:text-ink"
                >
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
