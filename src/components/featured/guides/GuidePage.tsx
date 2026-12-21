import Image from "next/image";
import Link from "next/link";
import { formatGuideDate, guides, GUIDES_PATH, type Guide } from "@/content/guides";
import { site } from "@/content/site";
import { ArrowLink } from "@/components/common/ArrowLink";
import { ExternalLink } from "@/components/common/ExternalLink";
import { JsonLd } from "@/components/common/JsonLd";
import { Reveal } from "@/components/common/motion/primitives";
import { FaqList } from "@/components/featured/sections/Faq";
import { GuideBlocks } from "./GuideBlocks";
import { GuideLinks } from "./GuideLinks";
import { guideGraph } from "./guideSeo";

/** Template delle guide /risorse/<slug>: tutto il contenuto arriva da content/guides.ts. */
export function GuidePage({ guide }: { guide: Guide }) {
  return (
    <article>
      <JsonLd data={guideGraph(guide)} />
      <GuideHeader guide={guide} />

      <div className="shell grid gap-12 pb-[clamp(5.5rem,12vw,11rem)] md:grid-cols-12 md:gap-8">
        <nav aria-labelledby="indice-guida" className="border-t border-ink/15 pt-6 md:col-span-4">
          <div className="md:sticky md:top-28">
            <p id="indice-guida" className="eyebrow text-ink-soft">
              In questa guida
            </p>
            <ol className="mt-5 text-[0.95rem] leading-snug">
              {guide.sections.map((section) => (
                <li key={section.id}>
                  <Link href={`#${section.id}`} className="inline-block py-1.5 text-ink-soft transition-colors hover:text-clay">
                    {section.heading}
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="md:col-span-7 md:col-start-6">
          {guide.sections.map((section) => (
            <section
              key={section.id}
              aria-labelledby={section.id}
              className="border-t border-ink/15 pt-8 pb-14 md:pt-10 md:pb-20"
            >
              <h2 id={section.id} className="font-serif text-h3 scroll-mt-28">
                {section.heading}
              </h2>
              <div className="mt-7 max-w-[68ch] space-y-5 text-[1.05rem] leading-relaxed text-ink-soft">
                <GuideBlocks blocks={section.blocks} />
              </div>
            </section>
          ))}

          <footer className="border-t border-ink/15 pt-8 text-sm leading-relaxed text-ink-soft">
            <h2 className="eyebrow">Fonti</h2>
            <ul className="mt-4">
              {guide.sources.map((source) => (
                <li key={source.href}>
                  <ExternalLink href={source.href} className="link-draw inline-block py-1.5 text-ink">
                    {source.label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
            <p className="mt-4">
              Fonti verificate il {formatGuideDate(guide.updatedAt)}.{guide.disclaimer && ` ${guide.disclaimer}`}
            </p>
          </footer>
        </div>
      </div>

      <section aria-labelledby="faq-guida-title" className="section-y bg-paper">
        <div className="shell grid gap-14 md:grid-cols-12 md:gap-8">
          <h2 id="faq-guida-title" className="font-serif text-h2 md:col-span-4">
            Domande <em className="serif-italic text-clay">frequenti.</em>
          </h2>
          <FaqList faqs={guide.faqs} className="md:col-span-7 md:col-start-6" />
        </div>
      </section>

      <GuideLinks id="altre-guide-title" guides={guides.filter((candidate) => candidate.slug !== guide.slug)} />

      <section aria-labelledby="cta-guida-title" className="grain section-y bg-forest-deep text-paper">
        <div className="shell grid gap-10 md:grid-cols-12">
          <h2 id="cta-guida-title" className="font-serif text-h1 md:col-span-7">
            Dalla guida alla tua <em className="serif-italic text-sand">struttura.</em>
          </h2>
          <Reveal className="md:col-span-4 md:col-start-9 md:self-end">
            <p className="text-lead text-paper/85">{guide.cta.text}</p>
            <ArrowLink href={`/?servizio=${guide.cta.serviceId}#contatti`} variant="light" className="mt-10">
              {guide.cta.label}
            </ArrowLink>
          </Reveal>
        </div>
      </section>
    </article>
  );
}

function GuideHeader({ guide }: { guide: Guide }) {
  return (
    <header className="shell grid gap-12 pt-32 pb-16 md:grid-cols-12 md:gap-8 md:pt-40 md:pb-24">
      <div className="md:col-span-7">
        <nav aria-label="Breadcrumb" className="eyebrow text-ink-soft">
          <ol className="flex flex-wrap gap-2">
            <li>
              <Link href="/" className="link-draw">Home</Link> /
            </li>
            <li>
              <Link href={GUIDES_PATH} className="link-draw">Risorse</Link> /
            </li>
            <li aria-current="page">{guide.topic}</li>
          </ol>
        </nav>
        <h1 className="mt-10 font-serif text-[clamp(2.6rem,5.2vw,5.25rem)] leading-[0.98] tracking-[-0.02em]">{guide.h1}</h1>
        <p className="mt-8 max-w-2xl text-lead text-ink-soft">{guide.lead}</p>
        <p className="mt-8 text-sm text-ink-soft">
          Di {site.owner.name} · Aggiornata il <time dateTime={guide.updatedAt}>{formatGuideDate(guide.updatedAt)}</time> ·{" "}
          {guide.readingMinutes} minuti di lettura
        </p>
      </div>
      {/* Senza ImageReveal: è l'immagine d'apertura e deve comparire subito (LCP). */}
      <div className="relative aspect-[4/3] overflow-hidden bg-sand md:col-span-4 md:col-start-9 md:aspect-[4/5] md:self-end">
        <Image
          src={guide.image.src}
          alt={guide.image.alt}
          style={{ objectPosition: guide.image.objectPosition }}
          fill
          priority
          sizes="(min-width: 768px) 32vw, 92vw"
          className="object-cover"
        />
      </div>
    </header>
  );
}
