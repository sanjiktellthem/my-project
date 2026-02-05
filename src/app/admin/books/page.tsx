import { requireAdmin } from '@/lib/guards';
import { AdminBooksClient } from '@/components/admin-books-client';

export default async function AdminBooksPage() {
  await requireAdmin();
  return (
    <div className="container space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Manage books</h1>
        <p className="mt-2 text-slate-600">Create, upload, and curate the catalog.</p>
      </div>
      <AdminBooksClient />
    </div>
  );
}
