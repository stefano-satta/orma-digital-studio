import type { GuideBlock } from "@/content/guides";
import { RichText } from "@/components/common/RichText";

function Block({ block }: { block: GuideBlock }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p>
          <RichText text={block.text} />
        </p>
      );
    case "list": {
      const ListTag = block.ordered ? "ol" : "ul";
      return (
        <ListTag className={`space-y-3 pl-5 marker:text-clay ${block.ordered ? "list-decimal" : "list-disc"}`}>
          {block.items.map((item) => (
            <li key={item} className="pl-2">
              <RichText text={item} />
            </li>
          ))}
        </ListTag>
      );
    }
    case "checklist":
      return (
        <ul className="border-b border-ink/15">
          {block.items.map((item) => (
            <li key={item} className="grid grid-cols-[1.75rem_1fr] items-baseline border-t border-ink/15 py-3.5 text-ink">
              <span aria-hidden="true" className="size-3 translate-y-px border border-clay" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "quote":
      return <blockquote className="border-l border-clay pl-6 font-serif text-[1.45rem] leading-snug text-ink">{block.text}</blockquote>;
    case "highlight":
      return <p className="border-y border-ink/15 py-6 font-serif text-[1.45rem] leading-snug text-ink">{block.text}</p>;
    case "table":
      return (
        <table className="w-full border-collapse text-left text-[0.95rem] tabular-nums md:text-base">
          <caption className="pb-4 text-left text-sm">{block.caption}</caption>
          <thead>
            <tr className="border-y border-ink/25 text-ink">
              {block.head.map((heading) => (
                <th key={heading} scope="col" className="py-3 pr-3 font-medium last:pr-0 last:text-right">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map(([rowHeading, ...cells]) => (
              <tr key={rowHeading} className="border-b border-ink/15">
                <th scope="row" className="py-3 pr-3 font-medium text-ink">
                  {rowHeading}
                </th>
                {cells.map((cell, cellIndex) => (
                  <td key={cellIndex} className="py-3 pr-3 last:pr-0 last:text-right">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
  }
}

export function GuideBlocks({ blocks }: { blocks: GuideBlock[] }) {
  return blocks.map((block, blockIndex) => <Block key={blockIndex} block={block} />);
}
