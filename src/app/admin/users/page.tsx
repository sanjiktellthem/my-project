import { requireAdmin } from '@/lib/guards';
import { AdminUsersClient } from '@/components/admin-users-client';

export default async function AdminUsersPage() {
  await requireAdmin();
  return (
    <div className="container space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Manage users</h1>
        <p className="mt-2 text-slate-600">Promote users, adjust roles, and keep data secure.</p>
      </div>
      <AdminUsersClient />
    </div>
  );
}
