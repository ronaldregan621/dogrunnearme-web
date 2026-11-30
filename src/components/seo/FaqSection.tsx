import Accordion from '@/components/ui/Accordion';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import { faqJsonLd, type Faq } from '@/lib/seo';
import JsonLd from './JsonLd';

/**
 * Visible FAQ plus its FAQPage JSON-LD. The schema is only ever emitted together with the visible questions.
 * Every answer starts open and sits in the served HTML (native details), so people and crawlers read it with no JavaScript.
 */
export default function FaqSection({
  id,
  title,
  intro,
  faqs,
  className,
}: {
  id: string;
  title: string;
  intro?: string;
  faqs: Faq[];
  className?: string;
}) {
  if (faqs.length === 0) return null;
  return (
    <section aria-labelledby={id} className={className ?? 'py-12 md:py-16'}>
      <JsonLd data={faqJsonLd(faqs)} />
      <Container>
        <SectionHeader id={id} eyebrow="Questions" title={title} intro={intro} />
        <Accordion
          className="mt-8"
          defaultOpen={faqs.length}
          items={faqs.map((f, i) => ({
            id: `${id}-${i}`,
            title: f.q,
            body: <p className="prose-width">{f.a}</p>,
          }))}
        />
      </Container>
    </section>
  );
}
