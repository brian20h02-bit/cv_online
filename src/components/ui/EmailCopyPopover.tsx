"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

interface EmailCopyPopoverProps {
  children: React.ReactNode;
  align?: "center" | "left" | "right";
  className?: string;
}

export function EmailCopyPopover({
  children,
  align = "center",
  className,
}: EmailCopyPopoverProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const alignmentClasses = {
    center: "left-1/2 -translate-x-1/2",
    left: "left-0",
    right: "right-0",
  };

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <div
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setOpen((prev) => !prev);
          }
        }}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Ver correo electrónico"
      >
        {children}
      </div>

      {open && (
        <div
          role="dialog"
          aria-label="Correo electrónico"
          className={cn(
            "absolute bottom-full z-30 mb-2 w-[min(280px,calc(100vw-2rem))]",
            alignmentClasses[align]
          )}
        >
          <div className="rounded-xl border border-border bg-surface p-3 shadow-xl shadow-black/30">
            <p className="mb-1 text-xs font-medium tracking-wider text-muted uppercase">
              Email
            </p>
            <p className="mb-3 break-all text-sm font-medium text-foreground">
              {siteConfig.email}
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className={cn(
                  "inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border",
                  "bg-surface-hover/60 px-3 py-2 text-xs font-medium text-foreground",
                  "transition-all duration-300 hover:border-blue-500/30 hover:text-primary",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                )}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    Copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copiar
                  </>
                )}
              </button>

              <a
                href={`mailto:${siteConfig.email}`}
                className={cn(
                  "inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg",
                  "bg-primary px-3 py-2 text-xs font-medium text-white",
                  "transition-all duration-300 hover:bg-primary-hover",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                )}
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Enviar
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
