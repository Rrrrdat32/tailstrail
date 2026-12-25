type JsonLdData = Record<string, unknown> | Record<string, unknown>[];

/** Renders schema.org structured data for search engines and AI assistants. */
export function JsonLd({ data }: { data: JsonLdData }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
