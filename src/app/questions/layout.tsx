import Link from 'next/link';

// This layout provides a focused, distraction-free reading experience for the Q&A section.
// Titles, descriptions and canonicals are set by each page. The root layout already has the one <main> landmark.
export default function QuestionsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link href="/" className="text-2xl font-bold text-green-600">
            Dog Park Directory
          </Link>
        </div>
      </div>
      <div>{children}</div>
    </div>
  );
}
