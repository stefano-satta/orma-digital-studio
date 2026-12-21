import type { Metadata } from "next";
import type { Project } from "@/content/portfolio";

/** Metadata di un caso studio: title, description, canonical, robots e Open Graph. */
export function projectMetadata(project: Project): Metadata {
  const projectKind = project.isConcept ? "concept" : "caso studio";
  const title = `${project.name} — ${projectKind} ${project.category.toLowerCase()}`;
  return {
    title,
    description: project.excerpt,
    alternates: { canonical: `/portfolio/${project.slug}` },
    // I concept (strutture immaginarie, foto provvisorie) non vanno in indice: tornano indicizzabili con isConcept: false.
    ...(project.isConcept ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title, description: project.excerpt, images: [{ url: project.cover.src, alt: project.cover.alt }] },
  };
}
