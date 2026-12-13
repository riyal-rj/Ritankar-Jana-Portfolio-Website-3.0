import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Copy, Check, ArrowUp } from "lucide-react";
import { EDUCATION, LINKS, OPEN_TO } from "@/lib/content";
import { useMode } from "@/lib/mode";
import { Reveal, Section } from "./Section";

export function Education() {
  const { mode } = useMode();
  const items = mode === "scan" ? EDUCATION.slice(0, 1) : EDUCATION;
  return (
    <Section
      id="education"
      kicker="Education"
      title={
        <>
          Where it <span className="serif text-signal">began.</span>
        </>
      }
    >
      <ul className="border-t border-rule">
        {items.map((e) => (
          <li key={e.when} className="border-b border-rule">
            <Reveal className="grid grid-cols-1 gap-2 py-6 md:grid-cols-[160px_1fr_auto] md:items-baseline md:gap-12">
              <p className="font-mono text-[12px] text-ink-faint">{e.when}</p>
              <div>
                <p className="text-[18px] font-medium tracking-tight text-ink">{e.stream}</p>
                <p className="mt-1 text-[14.5px] text-ink-soft">{e.school}</p>
                {mode === "full" && (
                  <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-ink-faint">
                    {e.detail}
                  </p>
                )}
              </div>
              <p className="text-[15px] font-medium tabular-nums text-ink md:text-right">
                {e.marks}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const CHANNELS = [
  { label: "Email", value: LINKS.email, href: `mailto:${LINKS.email}` },
  { label: "LinkedIn", value: "in/riyal-rj", href: LINKS.linkedin },
  { label: "GitHub", value: "riyal-rj", href: LINKS.github },
  { label: "LeetCode", value: "logiknest-RJ", href: LINKS.leetcode },
  { label: "X", value: "@jana_ritankar", href: LINKS.x },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  const [copyStatus, setCopyStatus] = useState("");
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Select the address to copy it");
    }
    window.setTimeout(() => setCopyStatus(""), 3000);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const name = String(d.get("name") || "");
    const company = String(d.get("company") || "");
    const message = String(d.get("message") || "");
    const email = String(d.get("email") || "");
    const subject = encodeURIComponent(
      `Opportunity${company ? ` at ${company}` : ""} — from ${name}`,
    );
    window.location.href = `mailto:${LINKS.email}?subject=${subject}&body=${encodeURIComponent(message + "\n\n" + name + "\n" + email)}`;
    setSent(true);
  };

  const field =
    "mt-2 w-full border-b border-rule-strong bg-transparent py-3 text-[16px] text-ink placeholder:text-ink-faint transition-colors focus:border-ink focus:outline-none";

  return (
    <section id="contact" className="scroll-mt-16 py-16 md:py-24">
      <div className="wrap">
        <Reveal>
          <p className="mono-label">Contact</p>
          <h2 className="display mt-5 max-w-5xl pb-2 text-[3rem] leading-[0.95] text-ink sm:text-[5rem] lg:text-[6.4rem]">
            Building something that has to work?{" "}
            <span className="serif text-signal">Let's talk.</span>
          </h2>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-soft">
            Roles, collaborations or a hard problem — I usually reply within a day or two.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {OPEN_TO.map((r) => (
              <li key={r.full} className="tag">
                {r.full}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${LINKS.email}`}
              className="email link inline-block text-[20px] font-medium text-ink sm:text-[26px]"
            >
              {LINKS.email}
            </a>
            <button
              type="button"
              className="icon-btn"
              onClick={copyEmail}
              aria-label="Copy email address"
            >
              {copyStatus === "Copied" ? <Check size={19} /> : <Copy size={19} />}
            </button>
            <span role="status" className="text-sm text-ink-soft">
              {copyStatus}
            </span>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <form onSubmit={onSubmit} className="space-y-8">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[13px] text-ink-faint">Name</span>
                  <input name="name" required autoComplete="name" className={field} />
                </label>
                <label className="block">
                  <span className="text-[13px] text-ink-faint">Company</span>
                  <input name="company" autoComplete="organization" className={field} />
                </label>
              </div>
              <label className="block">
                <span className="text-[13px] text-ink-faint">Email</span>
                <input name="email" type="email" required autoComplete="email" className={field} />
              </label>
              <label className="block">
                <span className="text-[13px] text-ink-faint">What are you working on?</span>
                <textarea name="message" rows={4} required className={`${field} resize-none`} />
              </label>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button type="submit" className="btn btn-primary">
                  Open email draft <ArrowRight className="h-4 w-4" />
                </button>
                {sent && (
                  <span role="status" className="text-[13px] text-ok">
                    Opening your mail client…
                  </span>
                )}
              </div>
            </form>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <ul className="border-t border-rule">
              {CHANNELS.map((c) => (
                <li key={c.label} className="border-b border-rule">
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-5"
                  >
                    <span className="text-[13px] text-ink-faint">{c.label}</span>
                    <span className="flex min-w-0 items-center gap-2 truncate text-[15px] text-ink-soft transition-colors group-hover:text-ink">
                      {c.value}
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 opacity-40 transition group-hover:opacity-100"
                        aria-hidden
                      />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="wrap flex flex-col gap-3 py-10 text-[13px] text-ink-faint md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Ritankar Jana</p>
        <p className="flex items-center gap-2">Kolkata, India · IST (UTC+5:30)</p>
        <a className="flex items-center gap-2 hover:text-signal" href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
