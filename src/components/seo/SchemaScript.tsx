interface Props {
  data: Record<string, unknown>;
}

// Escapes "<" so no value can close the script element.
export function SchemaScript({ data }: Props) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
