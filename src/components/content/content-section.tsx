import type { ReactNode } from "react";
import { LinkPills } from "@/components/content/link-pills";
import type { ContentBlock, ContentCard, ContentTable } from "@/content/pages/types";
import { cn } from "@/lib/utils";

type Tone = "white" | "cream";

const sectionBg: Record<Tone, string> = { white: "bg-white", cream: "bg-cream-50" };
const cardBg: Record<Tone, string> = { white: "bg-cream-50", cream: "bg-white" };

function DataTable({ table, caption }: { table: ContentTable; caption: string }) {
  return (
    <div
      tabIndex={0}
      role="region"
      aria-label={`Tabela: ${caption}`}
      className="overflow-x-auto rounded-card border border-line-400 bg-white"
    >
      <table className="w-full min-w-[640px] border-collapse text-ui/[1.45] text-ink-900">
        <thead>
          <tr>
            {table.head.map((cell) => (
              <th
                key={cell}
                scope="col"
                className="bg-navy-900 px-4.5 py-4 text-left text-sm/[1.3] font-semibold text-white"
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join("|")}>
              {row.map((cell, index) =>
                index === 0 ? (
                  <th
                    key={cell}
                    scope="row"
                    className="border-t border-line-100 px-4.5 py-3.5 text-left align-top font-semibold text-navy-900"
                  >
                    {cell}
                  </th>
                ) : (
                  <td
                    key={`${index}-${cell}`}
                    className="border-t border-line-100 px-4.5 py-3.5 align-top"
                  >
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CardGrid({ cards, tone }: { cards: readonly ContentCard[]; tone: Tone }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-4">
      {cards.map((card) => (
        <div
          key={card.heading}
          className={cn(
            "grid content-start gap-2.5 rounded-card-sm border border-line-400 p-6",
            cardBg[tone],
          )}
        >
          <h3 className="m-0 font-serif text-card-title/[1.2] font-medium text-navy-900">
            {card.heading}
          </h3>
          {card.paragraphs.map((text) => (
            <p key={text} className="m-0 text-body/[1.6] text-ink-800">
              {text}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="m-0 grid max-w-prose-wide list-none gap-3 p-0">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-body-lg/[1.55] text-ink-900">
          <span aria-hidden="true" className="mt-2.25 size-2 flex-none rounded-full bg-coral-600" />
          {item}
        </li>
      ))}
    </ul>
  );
}

type ContentSectionProps = {
  block: ContentBlock;
  tone: Tone;
  id: string;
  children?: ReactNode;
};

function ContentSection({ block, tone, id, children }: ContentSectionProps) {
  return (
    <section aria-labelledby={id} className={sectionBg[tone]}>
      <div className="mx-auto grid max-w-page content-start gap-5.5 px-gutter py-section-sm">
        <h2
          id={id}
          className="m-0 max-w-prose-wide font-serif text-h2-content font-medium text-balance text-navy-900"
        >
          {block.heading}
        </h2>
        {block.paragraphs?.map((text) => (
          <p key={text} className="m-0 max-w-prose text-body-lg text-pretty text-ink-800">
            {text}
          </p>
        ))}
        {block.table ? <DataTable table={block.table} caption={block.heading} /> : null}
        {block.cards?.length ? <CardGrid cards={block.cards} tone={tone} /> : null}
        {block.bullets?.length ? <BulletList items={block.bullets} /> : null}
        {block.links?.length ? <LinkPills links={block.links} /> : null}
        {children}
      </div>
    </section>
  );
}

export { ContentSection, type Tone };
