import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

interface SectionProps {
  id: string;
  kicker: string;
  title: ReactNode;
  lede?: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Section({
  id,
  kicker,
  title,
  lede,
  aside,
  children,
  className = "",
}: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-16 py-16 md:py-24 ${className}`}>
      <div className="wrap">
        <Reveal>
          <header className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
            <div className="max-w-3xl">
              <p className="mono-label flex items-center gap-3">
                <span className="h-px w-6 bg-signal" aria-hidden />
                {kicker}
              </p>
              <h2 className="display mt-5 text-[2.4rem] leading-[1] text-ink sm:text-[3.4rem] lg:text-[4rem]">
                {title}
              </h2>
              {lede && (
                <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-soft">{lede}</p>
              )}
            </div>
            {aside}
          </header>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
