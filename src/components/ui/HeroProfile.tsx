"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SocialLinks } from "@/components/ui/SocialIconButton";
import { easeSmooth } from "@/lib/animations";
import { siteConfig } from "@/lib/site";

export function HeroProfile() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: easeSmooth }}
      className="relative mx-auto w-full max-w-[320px] lg:mx-0"
    >
      <div
        className="pointer-events-none absolute -inset-4 rounded-[28px] bg-primary/12 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-[24px] border border-border bg-surface shadow-2xl shadow-black/30">
        <div className="relative aspect-[4/5] w-full">
          <Image
            src="/images/profile/brian-harrison.png"
            alt={`${siteConfig.name}, ${siteConfig.title}`}
            fill
            priority
            sizes="320px"
            className="object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="space-y-4 p-5">
          <div>
            <p className="text-lg font-semibold tracking-tight text-foreground">
              {siteConfig.name}
            </p>
            <p className="mt-0.5 text-sm text-muted">{siteConfig.title}</p>
            <p className="text-sm text-muted">{siteConfig.subtitle}</p>
          </div>

          <SocialLinks />

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            Disponible para nuevos proyectos
          </div>
        </div>
      </div>
    </motion.div>
  );
}
