export const MAX_PROJECT_IMAGES = 5;

export const PROJECT_IMAGE_ORDER = ["cover", "services", "dashboard"] as const;

export type ProjectImageExtension = "png" | "jpg" | "jpeg" | "webp";

export interface ProjectGalleryConfig {
  folder: string;
  extension: ProjectImageExtension;
  /** Slugs en orden. Si no se define, usa cover → services → dashboard. Máximo 5. */
  slugs?: string[];
}

export function buildProjectImages({
  folder,
  extension,
  slugs,
}: ProjectGalleryConfig): string[] {
  const orderedSlugs = slugs ?? [...PROJECT_IMAGE_ORDER];
  return orderedSlugs.slice(0, MAX_PROJECT_IMAGES).map(
    (slug) => `/images/projects/${folder}/${slug}.${extension}`
  );
}
