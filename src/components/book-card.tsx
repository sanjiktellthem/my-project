import Link from 'next/link';
import { Book, Author, Genre } from '@prisma/client';

interface BookCardProps {
  book: Book & { author: Author; genre: Genre };
}

export function BookCard({ book }: BookCardProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="h-24 w-16 flex-shrink-0 rounded-md bg-slate-100" />
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            <Link href={`/books/${book.id}`}>{book.title}</Link>
          </h3>
          <p className="text-sm text-slate-500">
            {book.author.name} · {book.genre.name}
          </p>
          <p className="mt-2 text-sm text-slate-600">{book.description}</p>
        </div>
      </div>
    </div>
  );
}
