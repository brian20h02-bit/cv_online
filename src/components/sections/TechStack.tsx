"use client";

import { motion } from "framer-motion";
import { Network } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  ExpressIcon,
  GitHubIcon,
  GitIcon,
  MySQLIcon,
  NextJsIcon,
  NodeJsIcon,
  PostgreSQLIcon,
  ReactIcon,
  SupabaseIcon,
  TailwindIcon,
  TypeScriptIcon,
  VercelIcon,
} from "@/components/ui/TechIcons";
import { fadeUpTransition, viewportOnce } from "@/lib/animations";
import { hoverPremium } from "@/lib/styles";
import { cn } from "@/lib/utils";

interface TechItem {
  name: string;
  icon: React.ReactNode;
}

interface TechCategory {
  label: string;
  items: TechItem[];
}

const techCategories: TechCategory[] = [
  {
    label: "Frontend",
    items: [
      { name: "React", icon: <ReactIcon className="h-6 w-6" /> },
      { name: "Next.js", icon: <NextJsIcon className="h-6 w-6" /> },
      { name: "TypeScript", icon: <TypeScriptIcon className="h-6 w-6" /> },
      { name: "Tailwind", icon: <TailwindIcon className="h-6 w-6" /> },
    ],
  },
  {
    label: "Backend",
    items: [
      { name: "Node.js", icon: <NodeJsIcon className="h-6 w-6" /> },
      { name: "Express", icon: <ExpressIcon className="h-6 w-6" /> },
      {
        name: "REST APIs",
        icon: <Network className="h-6 w-6 text-primary" aria-hidden="true" />,
      },
    ],
  },
  {
    label: "Base de Datos",
    items: [
      { name: "PostgreSQL", icon: <PostgreSQLIcon className="h-6 w-6" /> },
      { name: "MySQL", icon: <MySQLIcon className="h-6 w-6" /> },
      { name: "Supabase", icon: <SupabaseIcon className="h-6 w-6" /> },
    ],
  },
  {
    label: "Herramientas",
    items: [
      { name: "Git", icon: <GitIcon className="h-6 w-6" /> },
      { name: "GitHub", icon: <GitHubIcon className="h-6 w-6" /> },
      { name: "Vercel", icon: <VercelIcon className="h-6 w-6" /> },
    ],
  },
];

interface TechCardProps {
  tech: TechItem;
  index: number;
}

function TechCard({ tech, index }: TechCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={fadeUpTransition(index * 0.05)}
      className="group"
    >
      <div
        className={cn(
          "flex items-center gap-3 rounded-xl border border-border bg-surface/50 px-4 py-3.5 backdrop-blur-sm",
          "hover:bg-surface-hover/60",
          hoverPremium
        )}
      >
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-hover/80",
            "transition-all duration-300 group-hover:bg-primary/10 group-hover:shadow-[0_0_20px_rgba(37,99,235,0.15)]"
          )}
        >
          {tech.icon}
        </div>
        <span className="text-sm font-medium text-foreground">{tech.name}</span>
      </div>
    </motion.div>
  );
}

export function TechStack() {
  return (
    <section
      className="relative overflow-hidden py-24 md:py-32"
      aria-labelledby="tech-stack-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 hero-grid-pattern opacity-20"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          id="tech-stack-heading"
          title="Tecnologías que utilizo para construir soluciones escalables"
          subtitle="Trabajo con herramientas modernas enfocadas en rendimiento, mantenibilidad y crecimiento."
        />

        <div className="space-y-10">
          {techCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={fadeUpTransition(categoryIndex * 0.1)}
            >
              <h3 className="mb-4 text-sm font-medium tracking-wider text-muted uppercase">
                {category.label}
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {category.items.map((tech, index) => (
                  <TechCard
                    key={tech.name}
                    tech={tech}
                    index={categoryIndex * 4 + index}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
