"use client";

import { motion } from "framer-motion";
import { Lightbulb, PenTool, Rocket, Search } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fadeUpTransition, viewportOnce } from "@/lib/animations";
import { hoverPremium } from "@/lib/styles";
import { cn } from "@/lib/utils";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Analizo el problema",
    description: "Comprendo necesidades, procesos y objetivos.",
    icon: <Search className="h-4 w-4" aria-hidden="true" />,
  },
  {
    number: "02",
    title: "Diseño la solución",
    description: "Defino la mejor estrategia tecnológica para resolver el desafío.",
    icon: <Lightbulb className="h-4 w-4" aria-hidden="true" />,
  },
  {
    number: "03",
    title: "Desarrollo el sistema",
    description: "Construyo una solución moderna, escalable y mantenible.",
    icon: <PenTool className="h-4 w-4" aria-hidden="true" />,
  },
  {
    number: "04",
    title: "Implemento y optimizo",
    description: "Realizo mejoras continuas para maximizar resultados.",
    icon: <Rocket className="h-4 w-4" aria-hidden="true" />,
  },
];

interface ProcessStepCardProps {
  step: ProcessStep;
  index: number;
  isLast: boolean;
}

function ProcessStepCard({ step, index, isLast }: ProcessStepCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={fadeUpTransition(index * 0.1)}
      className="relative flex flex-1 flex-col"
    >
      <div
        className={cn(
          "relative h-full rounded-2xl border border-border bg-surface/40 p-5 backdrop-blur-sm md:p-6",
          "hover:bg-surface-hover/50",
          hoverPremium
        )}
      >
        <div className="mb-4 flex items-center justify-between">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            {step.icon}
          </div>
          <span className="text-xs font-medium tracking-wider text-accent">
            {step.number}
          </span>
        </div>

        <h3 className="mb-2 text-base font-semibold tracking-tight text-foreground md:text-lg">
          {step.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted">{step.description}</p>
      </div>

      {!isLast && (
        <div
          className="absolute top-1/2 -right-3 hidden h-px w-6 -translate-y-1/2 bg-gradient-to-r from-primary/30 to-primary/10 lg:block"
          aria-hidden="true"
        />
      )}
    </motion.div>
  );
}

export function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-surface py-24 md:py-32"
      aria-labelledby="process-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/40"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          id="process-heading"
          title="Cómo trabajo"
          subtitle="Cada proyecto comienza entendiendo el problema antes de diseñar una solución."
        />

        <div className="relative grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div
            className="pointer-events-none absolute top-1/2 right-0 left-0 hidden h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-border to-transparent lg:block"
            aria-hidden="true"
          />
          {processSteps.map((step, index) => (
            <ProcessStepCard
              key={step.number}
              step={step}
              index={index}
              isLast={index === processSteps.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
