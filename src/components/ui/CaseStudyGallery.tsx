"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { easeSmooth } from "@/lib/animations";
import { MAX_PROJECT_IMAGES } from "@/lib/projects";
import { cn } from "@/lib/utils";

const AUTOPLAY_INTERVAL_MS = 5000;

interface CaseStudyGalleryProps {
  images: string[];
  alt: string;
  direction: "left" | "right";
}

export function CaseStudyGallery({
  images,
  alt,
  direction,
}: CaseStudyGalleryProps) {
  const slides = images.slice(0, MAX_PROJECT_IMAGES);
  const slidesKey = slides.join("|");
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (slides.length === 0) return;
      setCurrent(((index % slides.length) + slides.length) % slides.length);
    },
    [slides.length]
  );

  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goPrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    setCurrent(0);
  }, [slidesKey]);

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;

    const intervalId = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [slides.length, slidesKey, isPaused]);

  if (slides.length === 0) return null;

  const slideX = direction === "left" ? -40 : 40;
  const hasMultiple = slides.length > 1;

  return (
    <motion.div
      initial={{ opacity: 0, x: slideX }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: easeSmooth }}
      className="group relative w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-primary/10 blur-3xl"
        aria-hidden="true"
      />

      <div
        className={cn(
          "relative aspect-[4/3] overflow-hidden rounded-xl border border-border",
          "shadow-2xl shadow-black/30 transition-all duration-300",
          "group-hover:border-blue-500/30 group-hover:shadow-[0_12px_40px_rgba(59,130,246,0.12)]"
        )}
        role="region"
        aria-roledescription="carousel"
        aria-label={`Galería de ${alt}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={slides[current]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: easeSmooth }}
            className="absolute inset-0"
          >
            <Image
              src={slides[current]}
              alt={`${alt} — imagen ${current + 1} de ${slides.length}`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              loading="lazy"
            />
          </motion.div>
        </AnimatePresence>

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={goPrev}
              className={cn(
                "absolute top-1/2 left-3 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center",
                "rounded-lg border border-border bg-background/70 text-foreground backdrop-blur-md",
                "opacity-0 transition-all duration-300 group-hover:opacity-100",
                "hover:border-blue-500/30 hover:bg-surface-hover hover:shadow-[0_4px_20px_rgba(59,130,246,0.15)]",
                "focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
              )}
              aria-label="Imagen anterior"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goNext}
              className={cn(
                "absolute top-1/2 right-3 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center",
                "rounded-lg border border-border bg-background/70 text-foreground backdrop-blur-md",
                "opacity-0 transition-all duration-300 group-hover:opacity-100",
                "hover:border-blue-500/30 hover:bg-surface-hover hover:shadow-[0_4px_20px_rgba(59,130,246,0.15)]",
                "focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
              )}
              aria-label="Imagen siguiente"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="absolute right-0 bottom-0 left-0 z-10 flex items-center justify-between gap-3 bg-gradient-to-t from-background/80 via-background/40 to-transparent px-4 pt-10 pb-3">
              <div
                className="flex items-center gap-1.5"
                role="tablist"
                aria-label="Seleccionar imagen"
              >
                {slides.map((slide, index) => (
                  <button
                    key={slide}
                    type="button"
                    role="tab"
                    aria-selected={index === current}
                    aria-label={`Ver imagen ${index + 1}`}
                    onClick={() => goTo(index)}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      index === current
                        ? "w-6 bg-primary shadow-[0_0_8px_rgba(37,99,235,0.5)]"
                        : "w-1.5 bg-muted/60 hover:bg-muted"
                    )}
                  />
                ))}
              </div>

              <span className="text-xs font-medium text-muted tabular-nums">
                {current + 1} / {slides.length}
              </span>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}
