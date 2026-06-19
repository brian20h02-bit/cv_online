"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/button";
import { CaseStudyGallery } from "@/components/ui/CaseStudyGallery";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fadeUpTransition, viewportOnce } from "@/lib/animations";
import { buildProjectImages, type ProjectGalleryConfig } from "@/lib/projects";
import { hoverPremium } from "@/lib/styles";
import { cn } from "@/lib/utils";

interface CaseStudy {
  number: string;
  title: string;
  problem: string;
  solution: string;
  result: string;
  impact: string[];
  technologies: string[];
  gallery: ProjectGalleryConfig;
  imagePosition: "left" | "right";
  url?: string;
}

const caseStudies: CaseStudy[] = [
  {
    number: "01",
    title: "Plataforma de Gestión Inmobiliaria",
    problem:
      "La administración y difusión manual de propiedades generaba pérdida de tiempo y limitaba el alcance comercial.",
    solution:
      "Se desarrolló una plataforma centralizada para gestionar inmuebles y facilitar su visualización online.",
    result:
      "Mayor presencia digital y optimización del proceso comercial.",
    impact: [
      "Centralización de propiedades",
      "Mayor visibilidad online",
      "Gestión simplificada",
    ],
    technologies: ["React", "Next.js", "TypeScript", "PostgreSQL", "Supabase"],
    gallery: {
      folder: "real-estate",
      extension: "png",
      slugs: ["cover", "services", "dashboard"],
    },
    imagePosition: "left",
    url: "https://www.paolavcastillo.com.ar",
  },
  {
    number: "02",
    title: "Sitio web para constructora y CRM interno",
    problem:
      "La empresa no contaba con herramientas para gestionar inventario y operaciones comerciales.",
    solution:
      "Implementación de un sistema interno para controlar stock, movimientos y usuarios.",
    result:
      "Mejor organización operativa y disponibilidad permanente de información.",
    impact: [
      "Control de inventario",
      "Organización operativa",
      "Información centralizada",
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Supabase",
    ],
    gallery: {
      folder: "crm-stock",
      extension: "png",
      slugs: ["cover", "services", "dashboard"],
    },
    imagePosition: "right",
    url: "https://grupo-rojim-web-prueba.vercel.app",
  },
  {
    number: "03",
    title: "Experiencia Web Inmersiva",
    problem:
      "Explorar nuevas posibilidades de interacción y experiencia de usuario.",
    solution:
      "Desarrollo de una experiencia narrativa interactiva inspirada en una investigación detectivesca.",
    result:
      "Profundización en animaciones avanzadas, diseño de interfaces y storytelling digital.",
    impact: [
      "Animaciones avanzadas",
      "Storytelling interactivo",
      "Diseño inmersivo",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    gallery: {
      folder: "batman",
      extension: "png",
      slugs: ["cover", "services", "dashboard"],
    },
    imagePosition: "left",
  },
];

interface CaseStudyItemProps {
  caseStudy: CaseStudy;
  index: number;
}

function CaseStudyDetail({ label, content }: { label: string; content: string }) {
  return (
    <div>
      <h4 className="mb-1.5 text-xs font-medium tracking-wider text-primary uppercase">
        {label}
      </h4>
      <p className="text-base leading-relaxed text-muted">{content}</p>
    </div>
  );
}

function CaseStudyImpact({ items }: { items: string[] }) {
  return (
    <div>
      <h4 className="mb-3 text-xs font-medium tracking-wider text-primary uppercase">
        Impacto
      </h4>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-muted">
            <Check
              className="mt-0.5 h-4 w-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function CaseStudyItem({ caseStudy, index }: CaseStudyItemProps) {
  const isImageLeft = caseStudy.imagePosition === "left";
  const images = buildProjectImages(caseStudy.gallery);

  return (
    <article
      className={cn(
        "grid items-center gap-10 lg:gap-16",
        "lg:grid-cols-2",
        !isImageLeft && "lg:[&>*:first-child]:order-2"
      )}
    >
      <CaseStudyGallery
        images={images}
        alt={caseStudy.title}
        direction={isImageLeft ? "left" : "right"}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={fadeUpTransition(index * 0.1)}
        className="flex flex-col"
      >
        <span className="mb-3 text-sm font-medium tracking-wider text-accent">
          CASO {caseStudy.number}
        </span>
        <h3 className="mb-6 text-[28px] leading-tight font-semibold tracking-tight text-foreground md:text-[36px]">
          {caseStudy.title}
        </h3>

        <div className="mb-8 space-y-5">
          <CaseStudyDetail label="Problema" content={caseStudy.problem} />
          <CaseStudyDetail label="Solución" content={caseStudy.solution} />
          <CaseStudyDetail label="Resultado" content={caseStudy.result} />
          <CaseStudyImpact items={caseStudy.impact} />
        </div>

        <div className="mb-8">
          <h4 className="mb-3 text-xs font-medium tracking-wider text-muted uppercase">
            Tecnologías
          </h4>
          <div className="flex flex-wrap gap-2">
            {caseStudy.technologies.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </div>

        {caseStudy.url ? (
          <a
            href={caseStudy.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver detalles de ${caseStudy.title} (abre en nueva pestaña)`}
            className={cn(
              buttonVariants({ variant: "secondary", size: "default" }),
              hoverPremium,
              "group w-fit"
            )}
          >
            Ver detalles
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        ) : null}
      </motion.div>
    </article>
  );
}

export function CaseStudies() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden py-24 md:py-32"
      aria-labelledby="case-studies-heading"
    >
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-primary/6 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          id="case-studies-heading"
          title="Soluciones desarrolladas para desafíos reales"
          subtitle="Cada proyecto nace de una necesidad específica y busca generar impacto mediante tecnología."
        />

        <div className="space-y-24 md:space-y-32">
          {caseStudies.map((caseStudy, index) => (
            <CaseStudyItem
              key={caseStudy.number}
              caseStudy={caseStudy}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
