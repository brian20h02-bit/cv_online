"use client";

import { Github, Linkedin, Mail, MessageCircle, type LucideIcon } from "lucide-react";
import { EmailCopyPopover } from "@/components/ui/EmailCopyPopover";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
  external?: boolean;
  isEmail?: boolean;
}

const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: siteConfig.links.github,
    icon: Github,
    external: true,
  },
  {
    label: "LinkedIn",
    href: siteConfig.links.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
    isEmail: true,
  },
  {
    label: "WhatsApp",
    href: siteConfig.links.whatsapp,
    icon: MessageCircle,
    external: true,
  },
];

const ariaLabels: Record<string, string> = {
  GitHub: "GitHub",
  LinkedIn: "LinkedIn",
  Email: "Ver correo electrónico",
  WhatsApp: "Contactar por WhatsApp",
};

interface SocialIconButtonProps {
  link: SocialLink;
}

function SocialIconButton({ link }: SocialIconButtonProps) {
  const Icon = link.icon;

  const buttonContent = (
    <div
      aria-label={ariaLabels[link.label]}
      className={cn(
        "group relative flex h-10 w-10 items-center justify-center rounded-xl",
        "border border-border bg-surface text-muted",
        "transition-all duration-300",
        "hover:-translate-y-0.5 hover:border-blue-500/30 hover:text-primary",
        "hover:shadow-[0_4px_20px_rgba(59,130,246,0.12)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
      )}
    >
      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
      {!link.isEmail && (
        <span
          className={cn(
            "pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap",
            "rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground",
            "opacity-0 shadow-lg shadow-black/20 transition-all duration-300",
            "group-hover:opacity-100 group-hover:-translate-y-0.5"
          )}
          role="tooltip"
        >
          {link.label}
        </span>
      )}
    </div>
  );

  if (link.isEmail) {
    return (
      <EmailCopyPopover align="center">{buttonContent}</EmailCopyPopover>
    );
  }

  return (
    <a
      href={link.href}
      target={link.external ? "_blank" : undefined}
      rel={link.external ? "noopener noreferrer" : undefined}
      aria-label={ariaLabels[link.label]}
    >
      {buttonContent}
    </a>
  );
}

export function SocialLinks() {
  return (
    <div className="flex items-center gap-2.5">
      {socialLinks.map((link) => (
        <SocialIconButton key={link.label} link={link} />
      ))}
    </div>
  );
}
