import { useState } from "react";
import { MotionConfig, LazyMotion, domAnimation } from "framer-motion";
import { ModeProvider } from "@/lib/mode";
import { About } from "@/components/spec/About";
import { Contact, Education, Footer } from "@/components/spec/Closing";
import { CommandPalette } from "@/components/spec/CommandPalette";
import { Experience } from "@/components/spec/Experience";
import { Hero } from "@/components/spec/Hero";
import { Masthead } from "@/components/spec/Masthead";
import { Projects } from "@/components/spec/Projects";
import { Recommendations } from "@/components/spec/Recommendations";

export default function Home() {
  const [palette, setPalette] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <ModeProvider>
          <Masthead onOpenPalette={() => setPalette(true)} />
          <main>
            <Hero />
            <Experience />
            <Projects />
            <About />
            <Recommendations />
            <Education />
            <Contact />
          </main>
          <Footer />
          <CommandPalette open={palette} setOpen={setPalette} />
        </ModeProvider>
      </LazyMotion>
    </MotionConfig>
  );
}
