import { prisma } from '@/lib/prisma';
import { BookCard } from '@/components/book-card';
import Link from 'next/link';

interface BooksPageProps {
  searchParams?: {
    q?: string;
    genre?: string;
    author?: string;
    sort?: string;
  };
}

export default async function BooksPage({ searchParams }: BooksPageProps) {
  const query = searchParams?.q ?? '';
  const genre = searchParams?.genre ?? '';
  const author = searchParams?.author ?? '';
  const sort = searchParams?.sort ?? 'newest';

  const [genres, authors] = await Promise.all([
    prisma.genre.findMany({ orderBy: { name: 'asc' } }),
    prisma.author.findMany({ orderBy: { name: 'asc' } })
  ]);

  const orderBy =
    sort === 'popular'
      ? { favorites: { _count: 'desc' } }
      : sort === 'title'
      ? { title: 'asc' }
      : { createdAt: 'desc' };

  const books = await prisma.book.findMany({
    where: {
      title: { contains: query, mode: 'insensitive' },
      ...(genre ? { genreId: genre } : {}),
      ...(author ? { authorId: author } : {})
    },
    orderBy,
    include: { author: true, genre: true }
  });

  return (
    <div className="container space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">Book catalog</h1>
        <p className="mt-2 text-slate-600">Search, filter, and find your next read.</p>
      </div>

      <form className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 md:grid-cols-4">
        <input
          name="q"
          placeholder="Search by title"
          defaultValue={query}
          className="rounded-md border border-slate-300 px-3 py-2"
        />
        <select name="genre" defaultValue={genre} className="rounded-md border border-slate-300 px-3 py-2">
          <option value="">All genres</option>
          {genres.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
        <select name="author" defaultValue={author} className="rounded-md border border-slate-300 px-3 py-2">
          <option value="">All authors</option>
          {authors.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
        <select name="sort" defaultValue={sort} className="rounded-md border border-slate-300 px-3 py-2">
          <option value="newest">Newest</option>
          <option value="popular">Popular</option>
          <option value="title">Title A-Z</option>
        </select>
        <div className="md:col-span-4 flex items-center justify-between">
          <button type="submit" className="rounded-md bg-brand-700 px-4 py-2 text-white">
            Apply filters
          </button>
          <Link href="/books" className="text-sm text-slate-500">
            Reset
          </Link>
        </div>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}
