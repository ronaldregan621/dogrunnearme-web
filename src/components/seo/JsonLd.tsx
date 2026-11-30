import { jsonLdString } from '@/lib/seo';

/** One JSON-LD script tag. Server rendered, so crawlers see it without JavaScript. */
export default function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />;
}
