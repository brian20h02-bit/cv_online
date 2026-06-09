"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { easeSmooth } from "@/lib/animations";

const specialties = [
  "Sistemas de gestión",
  "Automatización de procesos",
  "Plataformas empresariales",
  "Desarrollo Full Stack",
];

const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Supabase",
  "Tailwind",
  "Framer Motion",
];

export function HeroSpecialties() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: easeSmooth }}
      className="relative mx-auto w-full max-w-[300px] lg:mx-0 lg:max-w-none"
    >
      <div
        className="pointer-events-none absolute -inset-3 rounded-[28px] bg-primary/8 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative rounded-[24px] border border-border bg-surface p-5 shadow-xl shadow-black/20 md:p-6">
        <h2 className="mb-4 text-sm font-semibold tracking-tight text-foreground">
          Especialidades
        </h2>

        <ul className="mb-5 space-y-2.5">
          {specialties.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-muted"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              {item}
            </li>
          ))}
        </ul>

        <div className="mb-5 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        <h3 className="mb-3 text-xs font-medium tracking-wider text-muted uppercase">
          Tecnologías
        </h3>

        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
