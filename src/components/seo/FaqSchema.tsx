import { SchemaScript } from './SchemaScript';

interface Props {
  items: Array<{ question: string; answer: string }>;
}

export function FaqSchema({ items }: Props) {
  return (
    <SchemaScript
      data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      }}
    />
  );
}
