import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

interface FooterLink {
  label: string;
  href: string;
  icon: React.ReactNode;
  external?: boolean;
}

const footerLinks: FooterLink[] = [
  {
    label: "GitHub",
    href: siteConfig.links.github,
    icon: <Github className="h-4 w-4" aria-hidden="true" />,
    external: true,
  },
  {
    label: "LinkedIn",
    href: siteConfig.links.linkedin,
    icon: <Linkedin className="h-4 w-4" aria-hidden="true" />,
    external: true,
  },
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    icon: <Mail className="h-4 w-4" aria-hidden="true" />,
  },
  {
    label: "WhatsApp",
    href: siteConfig.links.whatsapp,
    icon: <MessageCircle className="h-4 w-4" aria-hidden="true" />,
    external: true,
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto w-full max-w-[1280px] px-6 py-10 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-center">
          <div className="text-center md:text-left">
            <p className="text-base font-semibold tracking-tight text-foreground">
              {siteConfig.name}
            </p>
            <p className="mt-0.5 text-sm text-muted">{siteConfig.title}</p>
            <p className="text-sm text-muted">{siteConfig.subtitle}</p>
            <p className="mt-2 text-sm text-muted">{siteConfig.location}</p>
            <p className="mt-1 text-sm text-emerald-400/90">
              {siteConfig.availability}
            </p>
          </div>

          <nav aria-label="Enlaces de contacto">
            <ul className="flex flex-wrap items-center justify-center gap-5 md:gap-6">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    aria-label={
                      link.external
                        ? `${link.label} (abre en nueva pestaña)`
                        : link.label
                    }
                    className={cn(
                      "inline-flex items-center gap-2 text-sm text-muted",
                      "transition-colors duration-300 hover:text-foreground",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:rounded-sm"
                    )}
                  >
                    {link.icon}
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center">
          <p className="text-sm text-muted">
            © 2026 {siteConfig.name}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
