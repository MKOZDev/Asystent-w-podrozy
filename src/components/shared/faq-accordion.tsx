import type { FaqItem } from "@/content/pages/types";

type FaqAccordionProps = {
  items: readonly FaqItem[];
  name?: string;
};

function FaqAccordion({ items, name = "faq" }: FaqAccordionProps) {
  return (
    <div className="grid border-t border-line-300">
      {items.map((item, index) => (
        <details
          key={item.question}
          name={name}
          open={index === 0}
          className="group border-b border-line-300"
        >
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-body-lg/[1.35] font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
            {item.question}
            <span
              aria-hidden="true"
              className="grid size-9 flex-none place-items-center rounded-full bg-sand-100 text-title-sm leading-none font-normal text-navy-900 group-open:bg-navy-900 group-open:text-white"
            >
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">−</span>
            </span>
          </summary>
          <p className="m-0 pr-13 pb-5.5 text-body/[1.6] text-pretty text-ink-700">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export { FaqAccordion };
