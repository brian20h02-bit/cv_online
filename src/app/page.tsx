import { About } from "@/components/sections/About";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Experience } from "@/components/sections/Experience";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { TechBadges } from "@/components/sections/TechBadges";
import { Solutions } from "@/components/sections/Solutions";
import { TechStack } from "@/components/sections/TechStack";

export default function Home() {
  return (
    <main>
      <Hero />
      <TechStack />
      <Solutions />
      <CaseStudies />
      <About />
      <Experience />
      <TechBadges />
      <Process />
      <FinalCTA />
    </main>
  );
}
