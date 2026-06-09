"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { fadeUpTransition, viewportOnce } from "@/lib/animations";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function FinalCTA() {
  return (
    <section
      id="cta"
      className="relative flex min-h-[180px] items-center py-16 md:min-h-[240px] md:py-20"
      aria-labelledby="final-cta-heading"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 text-center lg:px-8">
        <motion.h2
          id="final-cta-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={fadeUpTransition(0)}
          className="mx-auto mb-4 max-w-2xl text-[28px] leading-tight font-semibold tracking-tight text-foreground md:text-[36px]"
        >
          ¿Listo para transformar una idea en una solución digital?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={fadeUpTransition(0.1)}
          className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-muted md:text-[18px]"
        >
          Conversemos sobre cómo la tecnología puede ayudarte a optimizar
          procesos, organizar información y generar mejores resultados.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={fadeUpTransition(0.2)}
        >
          <a
            href={siteConfig.links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg" }), "group")}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Contactar por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
