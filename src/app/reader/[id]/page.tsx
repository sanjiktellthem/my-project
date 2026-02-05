import { prisma } from '@/lib/prisma';
import { requireSession } from '@/lib/guards';
import { ProgressForm } from '@/components/progress-form';
import { BookmarkForm } from '@/components/bookmark-form';
import Link from 'next/link';

interface ReaderPageProps {
  params: { id: string };
}

export default async function ReaderPage({ params }: ReaderPageProps) {
  const session = await requireSession();
  const book = await prisma.book.findUnique({
    where: { id: params.id },
    include: { author: true, genre: true }
  });

  if (!book) {
    return (
      <div className="container">
        <p className="text-slate-600">Book not found.</p>
      </div>
    );
  }

  const progress = await prisma.readingProgress.findUnique({
    where: { userId_bookId: { userId: session.user.id, bookId: book.id } }
  });

  return (
    <div className="container space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">{book.title}</h1>
          <p className="text-slate-600">{book.author.name}</p>
        </div>
        <Link href={`/books/${book.id}`} className="text-sm text-brand-700">
          Back to details
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          {book.fileUrl ? (
            <div className="space-y-2">
              <p className="text-sm text-slate-500">Download or open the file:</p>
              <a
                href={`/api/files/${encodeURIComponent(book.fileUrl)}`}
                className="text-sm font-medium text-brand-700"
              >
                Open file
              </a>
            </div>
          ) : (
            <div className="space-y-4 text-slate-700">
              <p>{book.textContent ?? 'This book does not have readable content yet.'}</p>
            </div>
          )}
        </div>
        <div className="space-y-4">
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <ProgressForm bookId={book.id} initialProgress={progress?.progress ?? 0} />
          </div>
          <BookmarkForm bookId={book.id} />
        </div>
      </div>
    </div>
  );
}
