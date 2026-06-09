"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { fadeUpTransition, viewportOnce } from "@/lib/animations";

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

export function TechBadges() {
  return (
    <section
      className="relative overflow-hidden py-16 md:py-20"
      aria-labelledby="tech-badges-heading"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8">
        <motion.h2
          id="tech-badges-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={fadeUpTransition(0)}
          className="mb-8 text-center text-sm font-medium tracking-wider text-muted uppercase"
        >
          Tecnologías Principales
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={fadeUpTransition(0.1)}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={fadeUpTransition(index * 0.05)}
            >
              <Badge className="px-3 py-1.5 text-sm transition-all duration-300 hover:border-blue-500/30 hover:bg-surface-hover hover:shadow-[0_4px_20px_rgba(59,130,246,0.08)]">
                {tech}
              </Badge>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
