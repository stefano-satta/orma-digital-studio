import Link from "next/link";
import { ExternalLink } from "@/components/common/ExternalLink";

const INLINE_PATTERN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;
const LINK_PATTERN = /^\[([^\]]+)\]\(([^)\s]+)\)$/;

const linkClassName = "text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:text-clay hover:decoration-clay";

/** Testo con **grassetto** e [link](href): percorsi interni con next/link, URL esterni in nuova scheda. */
export function RichText({ text }: { text: string }) {
  return text.split(INLINE_PATTERN).map((part, partIndex) => {
    if (part.startsWith("**")) {
      return (
        <strong key={partIndex} className="font-medium text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const linkMatch = LINK_PATTERN.exec(part);
    if (!linkMatch) return part;
    const [, label, href] = linkMatch;
    return href.startsWith("/") ? (
      <Link key={partIndex} href={href} className={linkClassName}>
        {label}
      </Link>
    ) : (
      <ExternalLink key={partIndex} href={href} className={linkClassName}>
        {label}
      </ExternalLink>
    );
  });
}
