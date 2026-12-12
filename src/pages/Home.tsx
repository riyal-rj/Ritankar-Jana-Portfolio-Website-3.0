import { useState } from "react";
import { ModeProvider } from "@/lib/mode";
import { About } from "@/components/spec/About";
import { Capabilities } from "@/components/spec/Capabilities";
import { Contact, Education, Footer } from "@/components/spec/Closing";
import { CommandPalette } from "@/components/spec/CommandPalette";
import { Experience } from "@/components/spec/Experience";
import { Hero } from "@/components/spec/Hero";
import { Masthead } from "@/components/spec/Masthead";
import { Projects } from "@/components/spec/Projects";
import { Recommendations } from "@/components/spec/Recommendations";
import { Stack } from "@/components/spec/Stack";

export default function Home() {
  const [palette, setPalette] = useState(false);
  return (
    <ModeProvider>
      <Masthead onOpenPalette={() => setPalette(true)} />
      <main>
        <Hero />
        <About />
        <Capabilities />
        <Experience />
        <Recommendations />
        <Stack />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
      <CommandPalette open={palette} setOpen={setPalette} />
    </ModeProvider>
  );
}
