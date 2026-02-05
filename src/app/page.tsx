import { prisma } from '@/lib/prisma';
import { BookCard } from '@/components/book-card';
import Link from 'next/link';

export default async function HomePage() {
  const newestBooks = await prisma.book.findMany({
    take: 3,
    orderBy: { createdAt: 'desc' },
    include: { author: true, genre: true }
  });

  const popularBooks = await prisma.book.findMany({
    take: 3,
    orderBy: { favorites: { _count: 'desc' } },
    include: { author: true, genre: true }
  });

  return (
    <div className="container space-y-10">
      <section className="rounded-2xl bg-gradient-to-r from-brand-700 to-brand-500 p-10 text-white">
        <h1 className="text-4xl font-semibold">Your Online Library, curated for focus.</h1>
        <p className="mt-4 max-w-xl text-lg text-white/90">
          Discover new titles, track reading progress, and build a personal collection from any device.
        </p>
        <div className="mt-6 flex gap-4">
          <Link href="/books" className="rounded-md bg-white px-5 py-3 text-sm font-semibold text-brand-700">
            Browse catalog
          </Link>
          <Link href="/auth/register" className="rounded-md border border-white px-5 py-3 text-sm font-semibold text-white">
            Create account
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">New arrivals</h2>
          <Link href="/books" className="text-sm font-medium text-brand-700">
            View all
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {newestBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Popular with readers</h2>
          <Link href="/books" className="text-sm font-medium text-brand-700">
            Explore catalog
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {popularBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>
    </div>
  );
}
