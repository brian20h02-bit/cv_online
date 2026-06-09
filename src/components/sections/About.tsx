"use client";

import { motion } from "framer-motion";
import { Brain, Code2, Users } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fadeUpTransition, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface AboutBlock {
  title: string;
  text: string;
  icon: React.ReactNode;
}

const aboutBlocks: AboutBlock[] = [
  {
    title: "Psicología",
    text: "Mi formación académica me permitió desarrollar habilidades de observación, análisis y comprensión del comportamiento humano.",
    icon: <Brain className="h-5 w-5" aria-hidden="true" />,
  },
  {
    title: "Experiencia con Personas",
    text: "La atención al cliente y la resolución de conflictos me enseñaron a identificar necesidades reales y comunicar soluciones de forma efectiva.",
    icon: <Users className="h-5 w-5" aria-hidden="true" />,
  },
  {
    title: "Desarrollo de Software",
    text: "Actualmente aplico ese enfoque al desarrollo de soluciones digitales, combinando tecnología, estrategia y experiencia de usuario.",
    icon: <Code2 className="h-5 w-5" aria-hidden="true" />,
  },
];

interface AboutBlockItemProps {
  block: AboutBlock;
  index: number;
  isLast: boolean;
}

function AboutBlockItem({ block, index, isLast }: AboutBlockItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={fadeUpTransition(index * 0.15)}
      className="relative flex gap-6 md:gap-8"
    >
      <div className="relative flex flex-col items-center">
        <div
          className={cn(
            "relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl",
            "border border-primary/30 bg-primary/10 text-primary",
            "shadow-[0_0_24px_rgba(37,99,235,0.15)]"
          )}
        >
          {block.icon}
        </div>
        {!isLast && (
          <div
            className="mt-3 w-px flex-1 min-h-[80px] bg-gradient-to-b from-primary/40 via-primary/20 to-transparent"
            aria-hidden="true"
          />
        )}
      </div>

      <div className={cn("pb-16 md:pb-20", isLast && "pb-0")}>
        <h3 className="mb-3 text-2xl font-semibold tracking-tight text-foreground md:text-[28px]">
          {block.title}
        </h3>
        <p className="max-w-2xl text-base leading-relaxed text-muted md:text-[18px]">
          {block.text}
        </p>
      </div>
    </motion.div>
  );
}

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-surface py-24 md:py-32"
      aria-labelledby="about-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/40"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          id="about-heading"
          title="Entender el problema es el primer paso para construir la solución."
          subtitle="Mi recorrido combina tecnología, comunicación y análisis humano para diseñar soluciones digitales con impacto real."
          align="center"
        />

        <div className="mx-auto max-w-3xl">
          <motion.blockquote
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={fadeUpTransition(0)}
            className="mb-16 border-l-2 border-primary pl-6 md:mb-20 md:pl-8"
          >
            <p className="text-lg leading-relaxed text-foreground italic md:text-xl">
              &ldquo;Comprender personas y procesos me permite diseñar soluciones
              más útiles antes de escribir una sola línea de código.&rdquo;
            </p>
          </motion.blockquote>

          {aboutBlocks.map((block, index) => (
            <AboutBlockItem
              key={block.title}
              block={block}
              index={index}
              isLast={index === aboutBlocks.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
