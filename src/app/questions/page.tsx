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
      <p className="text-xl text-gray-600 mb-8">
        Everything you need to know about dog parks, socialization, and alternatives
      </p>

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