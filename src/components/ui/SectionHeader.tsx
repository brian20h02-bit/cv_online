"use client";

import { motion } from "framer-motion";
import { fadeUpTransition, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  className?: string;
  align?: "left" | "center";
  id?: string;
}

export function SectionHeader({
  title,
  subtitle,
  className,
  align = "left",
  id,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "mx-auto max-w-3xl text-center",
        className
      )}
    >
      <motion.h2
        id={id}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={fadeUpTransition(0)}
        className="mb-4 text-[32px] leading-tight font-semibold tracking-tight text-foreground md:text-[48px]"
      >
        {title}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={fadeUpTransition(0.1)}
        className={cn(
          "text-base leading-relaxed text-muted md:text-[18px]",
          align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"
        )}
      >
        {subtitle}
      </motion.p>
    </div>
  );
}
