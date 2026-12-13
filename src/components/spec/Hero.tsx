import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { SiGithub, SiLeetcode, SiX } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { CLIENTS, LINKS } from "@/lib/content";
import { Portrait } from "./Portrait";

const profiles = [
  { label: "GitHub", url: LINKS.github, Icon: SiGithub },
  { label: "LinkedIn", url: LINKS.linkedin, Icon: FaLinkedin },
  { label: "LeetCode", url: LINKS.leetcode, Icon: SiLeetcode },
  { label: "X", url: LINKS.x, Icon: SiX },
];

export function Hero() {
  return (
    <section id="top">
      <div className="wrap hero">
        <div className="hero-intro">
          <div className="availability">
            <a href="#contact">
              <span className="live-dot" />
              Open to opportunities
            </a>
            <span title="IST (UTC+5:30)">
              <MapPin size={15} /> Kolkata, India
            </span>
          </div>
          <h1>
            Ritankar Jana<span>.</span>
          </h1>
          <p className="role-line">
            Backend &amp; <em>AI Engineer</em>
          </p>
          <p className="intro-text">
            At <a href="#trace">TCS</a>, I work directly with European banks and insurers to
            identify bottlenecks and design better workflows. I’m especially interested in{" "}
            <strong>fintech</strong> problems that combine{" "}
            <strong>backend engineering and applied AI</strong>.
          </p>
          <div className="hero-links">
            <a href="#trace" className="btn btn-primary">
              View my work <ArrowDown size={18} />
            </a>
            <div className="socials">
              {profiles.map(({ label, url, Icon }) => (
                <a
                  href={url}
                  key={label}
                  aria-label={label}
                  title={label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon size={21} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <Portrait />
      </div>
      <div className="wrap client-band">
        <p className="mono-label">Clients I've worked with</p>
        <ul>
          {CLIENTS.map((c) => (
            <li key={c.name}>
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                title={`${c.sector} · via ${c.via}`}
              >
                {c.name === "Euroclear" && (
                  <svg
                    viewBox="0 0 32 32"
                    width="30"
                    height="30"
                    aria-hidden
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.2"
                  >
                    <path d="M26 9A12 12 0 1 0 27 23M1 13h21M1 19h18" />
                  </svg>
                )}
                {c.name === "ING Belgium" ? (
                  <>
                    ING <small>Belgium</small>
                  </>
                ) : c.name === "AG Insurance" ? (
                  <>
                    <b>AG</b> Insurance
                  </>
                ) : (
                  c.name
                )}
                <ArrowUpRight aria-hidden size={14} className="client-arrow" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
