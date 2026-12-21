import Link from "next/link";
import { GUIDES_PATH, guidePath, type Guide } from "@/content/guides";

/** Elenco di guide in righe, per le pagine servizio e in coda a ogni guida. Senza guide non mostra nulla. */
export function GuideLinks({ id, guides }: { id: string; guides: Guide[] }) {
  if (guides.length === 0) return null;
  return (
    <section aria-labelledby={id} className="section-y bg-sand/45">
      <div className="shell grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <h2 id={id} className="font-serif text-h2">
            Guide <em className="serif-italic text-clay">utili.</em>
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-ink-soft">
            Consigli pratici e fonti verificabili, nella sezione{" "}
            <Link href={GUIDES_PATH} className="underline decoration-ink/30 underline-offset-4 text-ink">
              Risorse
            </Link>
            .
          </p>
        </div>
        <ul className="md:col-span-7 md:col-start-6">
          {guides.map((guide) => (
            <li key={guide.slug} className="border-t border-ink/15 last:border-b">
              <Link
                href={guidePath(guide)}
                className="group grid gap-2 py-7 md:grid-cols-[11rem_1fr_auto] md:items-baseline md:gap-6"
              >
                <span className="eyebrow text-ink-soft">{guide.topic}</span>
                <span className="font-serif text-[1.45rem] leading-snug transition-colors group-hover:text-clay">{guide.h1}</span>
                <span
                  aria-hidden="true"
                  className="hidden transition-transform duration-500 ease-(--ease-orma) group-hover:translate-x-1 md:block"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
