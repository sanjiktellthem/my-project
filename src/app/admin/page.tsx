import { requireAdmin } from '@/lib/guards';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export default async function AdminDashboard() {
  await requireAdmin();
  const [bookCount, userCount, authorCount, genreCount] = await Promise.all([
    prisma.book.count(),
    prisma.user.count(),
    prisma.author.count(),
    prisma.genre.count()
  ]);

  return (
    <div className="container space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Admin Dashboard</h1>
        <p className="mt-2 text-slate-600">Manage content, uploads, and users.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: 'Books', value: bookCount },
          { label: 'Users', value: userCount },
          { label: 'Authors', value: authorCount },
          { label: 'Genres', value: genreCount }
        ].map((item) => (
          <div key={item.label} className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className="text-2xl font-semibold">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-4">
        <Link href="/admin/books" className="rounded-md bg-brand-700 px-4 py-2 text-white">
          Manage books
        </Link>
        <Link href="/admin/users" className="rounded-md border border-slate-300 px-4 py-2 text-slate-700">
          Manage users
        </Link>
      </div>
    </div>
  );
}
