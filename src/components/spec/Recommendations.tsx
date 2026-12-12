import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { LINKS, RECOMMENDATIONS, type Recommendation } from "@/lib/content";
import { Reveal, Section } from "./Section";

const CLAMP_AT = 320;

function Card({ r }: { r: Recommendation }) {
  const [open, setOpen] = useState(false);
  const long = r.text.length > CLAMP_AT;
  return (
    <figure className="flex h-full flex-col">
      <span aria-hidden className="display text-[4rem] leading-[0.6] text-ink-faint/60">
        “
      </span>
      {/* Text is verbatim from LinkedIn */}
      <blockquote className="mt-4 flex-1">
        <p
          className={`whitespace-pre-line text-[17px] leading-[1.8] text-ink ${long && !open ? "line-clamp-6" : ""}`}
        >
          {r.text}
        </p>
        {long && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="mt-4 text-[13.5px] text-signal hover:opacity-80"
          >
            {open ? "Show less" : "Read more"}
          </button>
        )}
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-4 border-t border-rule pt-6">
        {r.photo && (
          <img
            src={r.photo}
            alt=""
            width={44}
            height={44}
            loading="lazy"
            className="h-11 w-11 rounded-full object-cover"
          />
        )}
        <div className="min-w-0">
          <p className="text-[15px] font-medium text-ink">{r.name}</p>
          <p className="text-[13px] text-ink-soft">
            {r.title} · {r.company}
          </p>
          <p className="mt-1 text-[12.5px] text-ink-faint">
            {r.relationship} · at{" "}
            {r.workedAtUrl ? (
              <a href={r.workedAtUrl} target="_blank" rel="noopener noreferrer" className="link">
                {r.workedAt}
              </a>
            ) : (
              r.workedAt
            )}{" "}
            · {r.date}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

export function Recommendations() {
  return (
    <Section
      id="review"
      kicker="Recommendations"
      title={
        <>
          In <span className="serif text-signal">their</span> words.
        </>
      }
      lede="From people I've built and shipped alongside, as written on LinkedIn."
      aside={
        <a
          href={LINKS.linkedinRecs}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          View on LinkedIn <ArrowUpRight className="h-4 w-4" />
        </a>
      }
    >
      <div className="grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-12">
        {RECOMMENDATIONS.map((r, i) => (
          <Reveal key={r.name} delay={i * 0.08}>
            <Card r={r} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
