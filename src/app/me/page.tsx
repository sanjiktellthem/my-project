import { requireSession } from '@/lib/guards';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export default async function MyLibraryPage() {
  const session = await requireSession();
  const [favorites, progress, bookmarks] = await Promise.all([
    prisma.favorite.findMany({
      where: { userId: session.user.id },
      include: { book: { include: { author: true, genre: true } } }
    }),
    prisma.readingProgress.findMany({
      where: { userId: session.user.id },
      include: { book: true },
      orderBy: { updatedAt: 'desc' }
    }),
    prisma.bookmark.findMany({
      where: { userId: session.user.id },
      include: { book: true },
      orderBy: { createdAt: 'desc' }
    })
  ]);

  return (
    <div className="container space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">My Library</h1>
        <p className="mt-2 text-slate-600">Track favorites, progress, and saved bookmarks.</p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Favorites</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {favorites.map((favorite) => (
            <div key={favorite.id} className="rounded-lg border border-slate-200 bg-white p-4">
              <h3 className="text-lg font-semibold">
                <Link href={`/books/${favorite.book.id}`}>{favorite.book.title}</Link>
              </h3>
              <p className="text-sm text-slate-500">{favorite.book.author.name}</p>
            </div>
          ))}
          {favorites.length === 0 ? (
            <p className="text-sm text-slate-500">No favorites yet.</p>
          ) : null}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Reading progress</h2>
        <div className="space-y-2">
          {progress.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-4">
              <div>
                <p className="font-medium">{item.book.title}</p>
                <p className="text-sm text-slate-500">Updated {item.updatedAt.toDateString()}</p>
              </div>
              <div className="text-sm font-semibold text-brand-700">{item.progress}%</div>
            </div>
          ))}
          {progress.length === 0 ? (
            <p className="text-sm text-slate-500">No progress updates yet.</p>
          ) : null}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Bookmarks</h2>
        <div className="space-y-2">
          {bookmarks.map((bookmark) => (
            <div key={bookmark.id} className="rounded-lg border border-slate-200 bg-white p-4">
              <p className="font-medium">{bookmark.book.title}</p>
              <p className="text-sm text-slate-500">{bookmark.location}</p>
              {bookmark.note ? <p className="text-sm text-slate-600">{bookmark.note}</p> : null}
            </div>
          ))}
          {bookmarks.length === 0 ? (
            <p className="text-sm text-slate-500">No bookmarks saved yet.</p>
          ) : null}
        </div>
      </section>
    </div>
  );
}
