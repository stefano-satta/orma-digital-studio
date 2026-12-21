import type { Metadata } from "next";
import { site } from "@/content/site";
import { guidePath, guides, guidesIndex, GUIDES_PATH, type Guide } from "@/content/guides";
import { schemaNodeId } from "@/components/common/JsonLd";

const OG_IMAGE_PATH = "/opengraph-image.jpg";

type PageSeo = { path: string; title: string; description: string; imageAlt: string };

// Definire openGraph nella pagina sostituisce quello della root: locale, siteName e immagine vanno ripetuti.
const baseMetadata = ({ path, title, description, imageAlt }: PageSeo) => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    locale: site.locale,
    siteName: site.name,
    url: path,
    title: `${title} · ${site.name}`,
    description,
    images: [{ url: OG_IMAGE_PATH, width: 1200, height: 630, alt: `${site.name}: ${imageAlt}` }],
  },
});

export function guidesIndexMetadata(): Metadata {
  const metadata = baseMetadata({
    path: GUIDES_PATH,
    title: guidesIndex.metaTitle,
    description: guidesIndex.metaDescription,
    imageAlt: guidesIndex.metaTitle,
  });
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "website" } };
}

export function guideMetadata(guide: Guide): Metadata {
  const metadata = baseMetadata({
    path: guidePath(guide),
    title: guide.metaTitle,
    description: guide.metaDescription,
    imageAlt: guide.h1,
  });
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
      authors: [site.owner.name],
    },
  };
}

const breadcrumb = (...items: { name: string; url: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, itemIndex) => ({
    "@type": "ListItem",
    position: itemIndex + 1,
    name: item.name,
    item: item.url,
  })),
});

const homeCrumb = { name: "Home", url: site.url };
const indexCrumb = { name: "Risorse", url: `${site.url}${GUIDES_PATH}` };

export function guidesIndexGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${indexCrumb.url}#page`,
        url: indexCrumb.url,
        name: guidesIndex.metaTitle,
        description: guidesIndex.metaDescription,
        inLanguage: "it-IT",
        isPartOf: { "@id": schemaNodeId("website") },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: guides.map((guide, guideIndex) => ({
            "@type": "ListItem",
            position: guideIndex + 1,
            url: `${site.url}${guidePath(guide)}`,
            name: guide.h1,
          })),
        },
      },
      breadcrumb(homeCrumb, indexCrumb),
    ],
  };
}

/** JSON-LD della guida: BlogPosting (autore e editore collegati ai nodi della home), BreadcrumbList e FAQPage. */
export function guideGraph(guide: Guide) {
  const pageUrl = `${site.url}${guidePath(guide)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${pageUrl}#article`,
        mainEntityOfPage: pageUrl,
        url: pageUrl,
        headline: guide.h1,
        description: guide.metaDescription,
        image: `${site.url}${guide.image.src}`,
        datePublished: guide.publishedAt,
        dateModified: guide.updatedAt,
        inLanguage: "it-IT",
        author: {
          "@type": "Person",
          "@id": schemaNodeId("founder"),
          name: site.owner.name,
          url: `${site.url}/#chi-sono`,
        },
        publisher: { "@type": "Organization", "@id": schemaNodeId("studio"), name: site.name, url: site.url },
        isPartOf: { "@id": schemaNodeId("website") },
        citation: guide.sources.map((source) => source.href),
      },
      breadcrumb(homeCrumb, indexCrumb, { name: guide.topic, url: pageUrl }),
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: guide.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };
}
