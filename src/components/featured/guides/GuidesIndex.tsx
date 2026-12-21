import Image from "next/image";
import Link from "next/link";
import { guidePath, guides, guidesIndex, type Guide } from "@/content/guides";
import { JsonLd } from "@/components/common/JsonLd";
import { ImageReveal } from "@/components/common/motion/primitives";
import { joinClassNames } from "@/lib/joinClassNames";
import { guidesIndexGraph } from "./guideSeo";

/** Indice /risorse: la prima guida in evidenza, le altre su due colonne sfalsate. */
export function GuidesIndex() {
  const [featuredGuide, ...otherGuides] = guides;
  return (
    <div className="shell pt-32 pb-[clamp(5.5rem,12vw,11rem)] md:pt-40">
      <JsonLd data={guidesIndexGraph()} />
      <header className="grid gap-8 md:grid-cols-12">
        <h1 className="font-serif text-h1 md:col-span-7">
          Risorse per chi <em className="serif-italic text-clay">ospita.</em>
        </h1>
        <p className="text-lead text-ink-soft md:col-span-4 md:col-start-9 md:self-end">{guidesIndex.lead}</p>
      </header>

      <Link
        href={guidePath(featuredGuide)}
        className="group mt-16 grid gap-8 border-t border-ink/15 pt-10 md:mt-24 md:grid-cols-12 md:pt-14"
      >
        <GuideImage guide={featuredGuide} className="aspect-[4/3] md:col-span-5 md:aspect-[4/5]" sizes="(min-width: 768px) 40vw, 92vw" priority />
        <div className="md:col-span-6 md:col-start-7 md:self-center">
          <GuideMeta guide={featuredGuide} />
          <h2 className="mt-5 font-serif text-h2 transition-colors group-hover:text-clay">{featuredGuide.h1}</h2>
          <p className="mt-6 max-w-xl leading-relaxed text-ink-soft">{featuredGuide.metaDescription}</p>
        </div>
      </Link>

      <div className="mt-20 grid gap-16 md:mt-28 md:grid-cols-12 md:gap-8">
        {otherGuides.map((guide, guideIndex) => {
          const isOffset = guideIndex % 2 === 1;
          return (
            <Link
              key={guide.slug}
              href={guidePath(guide)}
              className={joinClassNames("group block", isOffset ? "md:col-span-6 md:col-start-7 md:mt-28" : "md:col-span-5")}
            >
              <GuideImage guide={guide} className={isOffset ? "aspect-[16/11]" : "aspect-[4/3]"} sizes="(min-width: 768px) 48vw, 92vw" />
              <div className="mt-7">
                <GuideMeta guide={guide} />
                <h2 className="mt-4 font-serif text-h3 transition-colors group-hover:text-clay">{guide.h1}</h2>
                <p className="mt-4 max-w-lg leading-relaxed text-ink-soft">{guide.metaDescription}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function GuideMeta({ guide }: { guide: Guide }) {
  return (
    <p className="eyebrow text-ink-soft">
      {guide.topic} · {guide.readingMinutes} min
    </p>
  );
}

function GuideImage({ guide, className, sizes, priority }: { guide: Guide; className: string; sizes: string; priority?: boolean }) {
  const frameClassName = joinClassNames("relative overflow-hidden bg-sand", className);
  const image = (
    <Image
      src={guide.image.src}
      alt={guide.image.alt}
      style={{ objectPosition: guide.image.objectPosition }}
      fill
      priority={priority}
      sizes={sizes}
      className="object-cover transition-transform duration-[1600ms] ease-(--ease-orma) group-hover:scale-[1.03]"
    />
  );
  // La foto in apertura compare subito (LCP), le altre con la tenda.
  return priority ? <div className={frameClassName}>{image}</div> : <ImageReveal className={frameClassName}>{image}</ImageReveal>;
}
