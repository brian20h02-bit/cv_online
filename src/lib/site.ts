export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://brianharrison.dev";

export const siteConfig = {
  name: "Brian Harrison",
  shortName: "Brian H.",
  title: "Full Stack Developer",
  subtitle: "Digital Solutions Builder",
  location: "Córdoba, Argentina",
  availability: "Disponible para proyectos freelance",
  email: "brian20h02@gmail.com",
  links: {
    github: "https://github.com/brian20h02-bit",
    linkedin: "https://www.linkedin.com/in/brian-exequiel-harrison",
    whatsapp: "https://wa.me/543874027542",
  },
  seo: {
    title: "Brian Harrison | Full Stack Developer",
    description:
      "Desarrollo soluciones digitales para empresas mediante tecnologías modernas, automatización de procesos y plataformas escalables.",
    keywords: [
      "Full Stack Developer",
      "Software Developer",
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Supabase",
      "PostgreSQL",
      "Automatización",
      "Desarrollo Web",
      "Argentina",
      "Córdoba",
    ],
    ogDescription:
      "Transformo procesos complejos en soluciones digitales escalables.",
    ogImage: "/images/og/og-image.jpg",
  },
} as const;
