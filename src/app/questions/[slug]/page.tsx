import { dogParkQuestions } from '@/data/dogParkQuestions';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { faqJsonLd, pageMeta } from '@/lib/seo';
import { QUESTION_SEO } from '@/lib/nycSeo';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import { publicText, recommendableRuns, type RunWithSlugs } from '@/lib/westchester';

export const dynamicParams = false;

export async function generateStaticParams() {
  return dogParkQuestions.map((question) => ({
    slug: question.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const question = dogParkQuestions.find(q => q.slug === slug);
  
  if (!question) return {};
  const seo = QUESTION_SEO[question.slug] ?? { title: question.title, description: question.metaDescription };
  return pageMeta({ ...seo, path: `/questions/${question.slug}`, type: 'article' });
}

/** Stable hash so each question page rotates which three Westchester runs it highlights. */
function hashSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) {
    h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return h;
}

function pickWestchesterRuns(slug: string, count: number): RunWithSlugs[] {
  const pool = recommendableRuns;
  if (pool.length === 0) return [];
  const start = hashSlug(slug) % pool.length;
  const out: RunWithSlugs[] = [];
  for (let i = 0; i < Math.min(count, pool.length); i++) {
    out.push(pool[(start + i) % pool.length]);
  }
  return out;
}

export default async function QuestionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const question = dogParkQuestions.find(q => q.slug === slug);
  
  if (!question) {
    notFound();
  }

  const relatedQuestions = dogParkQuestions.filter(q => 
    question.relatedQuestions.includes(q.slug)
  );

  // The question and its full answer are both visible on the page, so FAQPage is allowed here.
  const jsonLd = faqJsonLd([{ q: question.title, a: question.fullAnswer }]);
  const westchesterPicks = pickWestchesterRuns(question.slug, 3);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <JsonLd data={jsonLd} />
      <Breadcrumbs
        path={`/questions/${question.slug}`}
        className="mb-4"
        items={[{ name: 'Home', href: '/' }, { name: 'Questions', href: '/questions' }, { name: question.title }]}
      />

      <nav aria-label="Back" className="mb-6">
        <Link href="/questions" className="inline-flex items-center gap-1.5 text-blue-600 hover:underline">
          <Icon icon={ArrowLeft} size={20} />
          Back to All Questions
        </Link>
      </nav>

      <article>
        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
          {question.title}
        </h1>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8">
          <p className="font-semibold text-gray-800">Quick Answer:</p>
          <p className="text-gray-700 mt-2">{question.quickAnswer}</p>
        </div>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 leading-relaxed text-lg">
            {question.fullAnswer}
          </p>
        </div>

        <section className="mt-12 border-t pt-8">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Westchester County options</h2>
          <p className="text-gray-700 mb-4">
            If you are comparing NYC dog parks with county runs, these three recommendable Westchester runs from our verified directory are a useful starting set for this topic.
            Each listing uses the name, town, and address stored in our Westchester data. Hours, permits, and amenities are on the run page.
          </p>
          <ul className="space-y-4 mb-6">
            {westchesterPicks.map((run) => (
              <li key={run.id} className="text-gray-700">
                <Link href={run.path} className="font-semibold text-pine-700 hover:underline">
                  {run.name}
                </Link>
                {' '}in {run.town}
                {run.address ? ` at ${publicText(run.address)}` : ''}
                {run.city_state_zip ? `, ${publicText(run.city_state_zip)}` : ''}.
                {run.hours ? ` Hours in our data: ${publicText(run.hours)}.` : ''}
                {run.fenced ? ` Fenced note: ${publicText(run.fenced)}.` : ''}
                {' '}Status: {run.status}.
              </li>
            ))}
          </ul>
          <p className="text-gray-700">
            Read the{' '}
            <Link href="/westchester/dog-park-rules" className="text-pine-700 font-semibold hover:underline">
              Westchester dog park rules
            </Link>
            {' '}guide for permits and the county 6 foot leash rule, and check{' '}
            <Link href="/westchester/seasonal-conditions" className="text-pine-700 font-semibold hover:underline">
              seasonal conditions
            </Link>
            {' '}before planning a beach or seasonal visit. The full map and town list live on{' '}
            <Link href="/westchester" className="text-pine-700 font-semibold hover:underline">
              Westchester dog runs
            </Link>
            .
          </p>
        </section>

        <section className="mt-12 border-t pt-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Related Questions</h2>
          <div className="grid gap-4">
            {relatedQuestions.map((related) => (
              <Link
                key={related.slug}
                href={`/questions/${related.slug}`}
                className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
              >
                <h3 className="font-semibold text-blue-600 hover:underline">
                  {related.title}
                </h3>
                <p className="text-gray-600 mt-1 text-sm">
                  {related.quickAnswer}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12 bg-green-50 p-6 rounded-lg">
          <h2 className="text-xl font-bold mb-3">Find dog parks by borough or county</h2>
          <p className="text-gray-700 mb-4">
            Browse the NYC directory for parks with hours and amenity flags, open a borough page such as Manhattan or Brooklyn for a local shortlist, or switch to Westchester for fenced runs, beaches, and town pages with straight line distances.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link 
              href="/parks" 
              className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
            >
              NYC dog parks directory
            </Link>
            <Link 
              href="/westchester" 
              className="inline-block border border-green-700 text-green-800 px-6 py-3 rounded-lg hover:bg-green-100 transition"
            >
              Westchester dog runs
            </Link>
          </div>
        </section>
      </article>
    </div>
  );
}
