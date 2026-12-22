import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import { dogParkQuestions } from '@/data/dogParkQuestions';
import type { Metadata } from 'next';
import { itemListJsonLd, pageMeta } from '@/lib/seo';
import { NYC_STATIC } from '@/lib/nycSeo';
import Breadcrumbs from '@/components/westchester/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';

export const metadata: Metadata = pageMeta({ ...NYC_STATIC['/questions'], path: '/questions' });

export default function QuestionsHub() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <JsonLd data={itemListJsonLd('Dog park questions and answers', dogParkQuestions.map((q) => ({ name: q.title, path: `/questions/${q.slug}` })))} />
      <Breadcrumbs path="/questions" className="mb-6" items={[{ name: 'Home', href: '/' }, { name: 'Questions' }]} />
      <h1 className="text-4xl font-bold mb-4 text-gray-900">
        Dog Park Questions & Answers
      </h1>
      <p className="text-xl text-gray-600 mb-6">
        Everything you need to know about dog parks, socialization, and alternatives
      </p>

      <section className="mb-10 max-w-3xl text-gray-700 space-y-4">
        <p>
          This hub collects {dogParkQuestions.length} common questions about dog parks, socialization, and alternatives.
          Each card shows the quick answer from our questions data. Open the full page for the longer answer, related topics, and a rotating set of recommendable Westchester runs drawn from our verified county directory.
        </p>
        <p>
          Pair these answers with practical listings: the{' '}
          <Link href="/parks" className="text-pine-700 font-semibold hover:underline">
            NYC dog parks directory
          </Link>
          {' '}for hours and amenity filters,{' '}
          <Link href="/dog-rules" className="text-pine-700 font-semibold hover:underline">
            NYC dog rules
          </Link>
          {' '}for leash hours and always leash zones, and{' '}
          <Link href="/westchester" className="text-pine-700 font-semibold hover:underline">
            Westchester dog runs
          </Link>
          {' '}when you want fenced county options. Rules and seasonal notes for the county are on{' '}
          <Link href="/westchester/dog-park-rules" className="text-pine-700 font-semibold hover:underline">
            dog park rules
          </Link>
          {' '}and{' '}
          <Link href="/westchester/seasonal-conditions" className="text-pine-700 font-semibold hover:underline">
            seasonal conditions
          </Link>
          .
        </p>
        <p>
          Topics here include whether parks are a good fit, how long to stay, trainer and vet concerns, the 3 3 3 and 7 7 7 rules, public places that welcome dogs, and shelter visit etiquette.
          We do not invent visitor counts or fake reviews on these pages. Answers stay at the level already stored in the questions data.
        </p>
      </section>

      <div className="grid md:grid-cols-2 gap-6">
        {dogParkQuestions.map((question) => (
          <Link
            key={question.slug}
            href={`/questions/${question.slug}`}
            className="block p-6 bg-white border border-gray-200 rounded-lg hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold mb-3 text-blue-600 hover:underline">
              {question.title}
            </h2>
            <p className="text-gray-600">
              {question.quickAnswer}
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm text-blue-500 hover:underline">
              Read full answer
              <Icon icon={ArrowRight} size={16} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
