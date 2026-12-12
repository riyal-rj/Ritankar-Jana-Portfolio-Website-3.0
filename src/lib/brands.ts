import type { CSSProperties } from "react";

// Brand tone per client site; values live in styles.css so they adapt to the theme
const BRAND_BY_HOST: Record<string, string> = {
  "euroclear.com": "var(--brand-euroclear)",
  "ing.be": "var(--brand-ing)",
  "aginsurance.be": "var(--brand-ag)",
  "sothebys.com": "var(--brand-sothebys)",
};

/** Inline style that sets `--brand` for a client URL, or nothing for other links. */
export function brandStyle(url?: string): CSSProperties | undefined {
  if (!url) return undefined;
  const host = new URL(url).hostname.replace(/^www\./, "");
  const brand = BRAND_BY_HOST[host];
  return brand ? ({ "--brand": brand } as CSSProperties) : undefined;
}
