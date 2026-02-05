import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { FavoriteButton } from '@/components/favorite-button';

interface BookDetailProps {
  params: { id: string };
}

export default async function BookDetailPage({ params }: BookDetailProps) {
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

  return (
    <div className="container space-y-6">
      <div className="grid gap-8 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-4">
          <h1 className="text-3xl font-semibold">{book.title}</h1>
          <p className="text-slate-600">{book.author.name} · {book.genre.name}</p>
          <p className="text-slate-700 leading-relaxed">{book.description}</p>
          <div className="flex gap-3">
            <Link
              href={`/reader/${book.id}`}
              className="rounded-md bg-brand-700 px-4 py-2 text-white"
            >
              Read now
            </Link>
            <FavoriteButton bookId={book.id} />
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-semibold">Details</h2>
          <dl className="mt-4 space-y-2 text-sm text-slate-600">
            <div>
              <dt className="font-medium text-slate-800">Genre</dt>
              <dd>{book.genre.name}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-800">Author</dt>
              <dd>{book.author.name}</dd>
            </div>
            {book.publishedAt ? (
              <div>
                <dt className="font-medium text-slate-800">Published</dt>
                <dd>{book.publishedAt.toDateString()}</dd>
              </div>
            ) : null}
          </dl>
        </div>
      </div>
    </div>
  );
}
