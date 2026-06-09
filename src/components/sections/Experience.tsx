"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fadeUpTransition, viewportOnce } from "@/lib/animations";
import { hoverPremium } from "@/lib/styles";
import { cn } from "@/lib/utils";

interface ExperienceItem {
  period: string;
  company: string;
  description?: string;
  learnings: string[];
  isCurrent?: boolean;
}

const experienceItems: ExperienceItem[] = [
  {
    period: "2022 - 2023",
    company: "Estudio Jurídico Manfredi & Asociados",
    learnings: [
      "Gestión de clientes",
      "Negociación",
      "Resolución de situaciones complejas",
    ],
  },
  {
    period: "2023 - 2024",
    company: "Apex America",
    learnings: [
      "Comunicación profesional",
      "Resolución de problemas",
      "Orientación al cliente",
    ],
  },
  {
    period: "2024 - 2025",
    company: "VN Global",
    learnings: [
      "Atención masiva",
      "Gestión eficiente",
      "Trabajo bajo presión",
    ],
  },
  {
    period: "2024 - Actualidad",
    company: "Freelance Developer",
    description:
      "Actualmente diseño y desarrollo soluciones digitales personalizadas para clientes de distintos sectores.",
    learnings: [
      "Desarrollo Full Stack",
      "Soluciones personalizadas",
      "Diseño de sistemas",
      "Automatización de procesos",
    ],
    isCurrent: true,
  },
];

interface TimelineItemProps {
  item: ExperienceItem;
  index: number;
  isLast: boolean;
}

function TimelineItem({ item, index, isLast }: TimelineItemProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={fadeUpTransition(index * 0.1)}
      className="group relative flex gap-6 md:gap-8"
    >
      <div className="relative flex flex-col items-center">
        <div
          className={cn(
            "relative z-10 h-4 w-4 shrink-0 rounded-full border-2 transition-all duration-300",
            item.isCurrent
              ? "border-primary bg-primary shadow-[0_0_16px_rgba(37,99,235,0.5)]"
              : "border-primary/40 bg-surface group-hover:border-primary group-hover:bg-primary/80 group-hover:shadow-[0_0_12px_rgba(37,99,235,0.3)]"
          )}
        >
          {item.isCurrent && (
            <span className="absolute inset-0 animate-ping rounded-full bg-primary/40" />
          )}
        </div>
        {!isLast && (
          <div
            className="mt-2 w-px flex-1 bg-gradient-to-b from-primary/30 via-border to-transparent"
            aria-hidden="true"
          />
        )}
      </div>

      <div
        className={cn(
          "mb-10 flex-1 rounded-2xl border border-border bg-surface/40 p-5 backdrop-blur-sm md:p-6",
          hoverPremium,
          item.isCurrent &&
            "border-primary/40 bg-surface-hover/50 shadow-[0_0_40px_rgba(37,99,235,0.12)]",
          isLast && "mb-0"
        )}
      >
        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <time className="text-sm font-medium text-accent">{item.period}</time>
          {item.isCurrent && (
            <span className="inline-flex w-fit items-center rounded-full border border-primary/40 bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-primary shadow-[0_0_12px_rgba(37,99,235,0.2)]">
              Actual
            </span>
          )}
        </div>

        <h3 className="mb-3 text-lg font-semibold tracking-tight text-foreground md:text-xl">
          {item.company}
        </h3>

        {item.description && (
          <p className="mb-4 text-sm leading-relaxed text-muted md:text-base">
            {item.description}
          </p>
        )}

        <div>
          <p className="mb-2.5 text-xs font-medium tracking-wider text-muted uppercase">
            Aprendizajes
          </p>
          <ul className="flex flex-wrap gap-2">
            {item.learnings.map((learning) => (
              <li
                key={learning}
                className="rounded-md border border-border bg-surface/80 px-2.5 py-1 text-xs text-muted transition-colors duration-300 group-hover:border-primary/20 group-hover:text-foreground"
              >
                {learning}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  );
}

export function Experience() {
  return (
    <section
      className="relative overflow-hidden py-24 md:py-32"
      aria-labelledby="experience-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 hero-grid-pattern opacity-20"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-accent/5 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          id="experience-heading"
          title="Experiencia y evolución profesional"
          subtitle="Cada etapa aportó habilidades que hoy aplico en el desarrollo de soluciones digitales."
        />

        <div className="mx-auto max-w-3xl">
          {experienceItems.map((item, index) => (
            <TimelineItem
              key={item.company}
              item={item}
              index={index}
              isLast={index === experienceItems.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
