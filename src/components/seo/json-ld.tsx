import { serializeJsonLd, type JsonLdNode } from "@/lib/seo/json-ld";

type JsonLdProps = { data: readonly (JsonLdNode | null)[] };

function JsonLd({ data }: JsonLdProps) {
  const nodes = data.filter((node): node is JsonLdNode => node !== null);
  const [first, ...rest] = nodes;
  if (!first) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(rest.length === 0 ? first : nodes) }}
    />
  );
}

export { JsonLd };
