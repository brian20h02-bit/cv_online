"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { HeroProfile } from "@/components/ui/HeroProfile";
import { HeroSpecialties } from "@/components/ui/HeroSpecialties";
import { fadeUpTransition } from "@/lib/animations";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section
      className="relative flex min-h-screen items-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-background" aria-hidden="true" />

      <div
        className="pointer-events-none absolute inset-0 hero-grid-pattern opacity-40"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute top-1/4 left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-primary/8 blur-[120px]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute top-1/2 right-0 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/4 rounded-full bg-accent/6 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pt-24 pb-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[320px_1fr_280px] lg:gap-14 xl:gap-20">
          <HeroProfile />

          <div className="flex flex-col lg:px-2">
            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={fadeUpTransition(0.1)}
              className="mb-6 text-[32px] leading-[1.12] font-semibold tracking-tight text-foreground md:text-[40px] lg:text-[52px] xl:text-[56px]"
            >
              Transformo procesos complejos en{" "}
              <span className="text-gradient-primary">soluciones digitales</span>{" "}
              escalables.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={fadeUpTransition(0.2)}
              className="mb-8 max-w-xl text-base leading-relaxed text-muted md:text-[18px]"
            >
              Ayudo a empresas y profesionales a digitalizar operaciones,
              automatizar tareas y construir herramientas que generan resultados
              reales.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={fadeUpTransition(0.3)}
              className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a
                href="#projects"
                className={cn(buttonVariants({ size: "lg" }), "group")}
              >
                Ver Casos de Éxito
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <a
                href={siteConfig.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Hablemos
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={fadeUpTransition(0.4)}
              className="text-sm leading-relaxed text-muted"
            >
              Especializado en sistemas, automatización y plataformas
              empresariales.
            </motion.p>
          </div>

          <HeroSpecialties />
        </div>
      </div>
    </section>
  );
}
