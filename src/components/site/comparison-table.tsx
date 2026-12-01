import { SectionHeading } from "@/components/shared/section-heading";
import { MoreLink } from "@/components/site/more-link";
import { comparison } from "@/content/home";
import { cn } from "@/lib/utils";

function ComparisonTable() {
  const lastRow = comparison.rows.length - 1;
  return (
    <section
      id="dlaczego"
      aria-labelledby="dlaczego-title"
      className="scroll-mt-header bg-navy-900 text-white"
    >
      <div className="mx-auto max-w-page px-gutter py-section">
        <SectionHeading
          id="dlaczego-title"
          eyebrow="Dlaczego ja"
          title="Asystent podróży online, biuro czy planowanie samemu?"
          tone="dark"
          className="mb-[clamp(32px,4vw,52px)] max-w-[700px]"
        />
        <div
          tabIndex={0}
          role="region"
          aria-labelledby="dlaczego-title"
          className="-mx-gutter overflow-x-auto px-gutter"
        >
          <table className="w-full min-w-[680px] border-separate border-spacing-0 text-body/[1.45]">
            <caption className="sr-only">
              Porównanie: Asystent w Podróży, biuro podróży i planowanie samemu
            </caption>
            <thead>
              <tr>
                <td className="w-1/5 pr-4 pb-4.5" />
                {comparison.columns.map((column, index) => (
                  <th
                    key={column}
                    scope="col"
                    className={cn(
                      "px-5 pt-5 pb-4.5 text-left font-serif font-medium",
                      index === 0
                        ? "w-[28%] rounded-t-panel bg-navy-700 text-title-sm text-white"
                        : "w-[26%] text-column-title text-mist-300",
                    )}
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((row, rowIndex) => (
                <tr key={row.label}>
                  <th
                    scope="row"
                    className="border-t border-white/14 py-4.5 pr-4 text-left font-semibold text-sand-400"
                  >
                    {row.label}
                  </th>
                  {row.values.map((value, index) => (
                    <td
                      key={index}
                      className={cn(
                        "border-t border-white/14 px-5 py-4.5 align-top",
                        index === 0 ? "bg-navy-700 text-white" : "text-mist-300",
                        index === 0 && rowIndex === lastRow && "rounded-b-panel pb-5.5",
                      )}
                    >
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <MoreLink
          href="/o-mnie"
          context="o mnie i o tym, jak pracuję"
          tone="dark"
          className="mt-6"
        />
      </div>
    </section>
  );
}

export { ComparisonTable };
