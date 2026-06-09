"use client";

import { motion } from "framer-motion";
import { Database, Globe, Workflow, Zap } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fadeUpTransition, viewportOnce } from "@/lib/animations";
import { hoverPremium } from "@/lib/styles";
import { cn } from "@/lib/utils";

interface Solution {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const solutions: Solution[] = [
  {
    title: "Digitalización de Procesos",
    description:
      "Transformo tareas manuales y repetitivas en flujos digitales eficientes.",
    icon: <Workflow className="h-5 w-5" aria-hidden="true" />,
  },
  {
    title: "Sistemas de Gestión",
    description:
      "Desarrollo plataformas internas para administrar información crítica de forma segura.",
    icon: <Database className="h-5 w-5" aria-hidden="true" />,
  },
  {
    title: "Automatización",
    description:
      "Reduzco tiempos operativos mediante soluciones personalizadas y escalables.",
    icon: <Zap className="h-5 w-5" aria-hidden="true" />,
  },
  {
    title: "Presencia Digital",
    description:
      "Creo experiencias web modernas que fortalecen la imagen y el alcance de las empresas.",
    icon: <Globe className="h-5 w-5" aria-hidden="true" />,
  },
];

interface SolutionCardProps {
  solution: Solution;
  index: number;
}

function SolutionCard({ solution, index }: SolutionCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={fadeUpTransition(index * 0.1)}
      className="group"
    >
      <div
        className={cn(
          "relative h-full rounded-xl border border-border bg-surface/40 p-5 backdrop-blur-sm",
          "hover:bg-surface-hover/50",
          hoverPremium
        )}
      >
        <div
          className={cn(
            "mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary",
            "transition-all duration-300 group-hover:bg-primary/15 group-hover:shadow-[0_0_20px_rgba(37,99,235,0.1)]"
          )}
        >
          {solution.icon}
        </div>
        <h3 className="mb-2 text-lg font-semibold tracking-tight text-foreground">
          {solution.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted">
          {solution.description}
        </p>
      </div>
    </motion.article>
  );
}

export function Solutions() {
  return (
    <section
      id="solutions"
      className="relative overflow-hidden bg-surface py-24 md:py-32"
      aria-labelledby="solutions-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/50"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          id="solutions-heading"
          title="Soluciones enfocadas en resultados"
          subtitle="No solo desarrollo software. Diseño herramientas digitales para optimizar procesos y potenciar negocios."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {solutions.map((solution, index) => (
            <SolutionCard key={solution.title} solution={solution} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
