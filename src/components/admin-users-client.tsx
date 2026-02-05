'use client';

import { useEffect, useState } from 'react';

type User = {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
  createdAt: string;
};

export function AdminUsersClient() {
  const [users, setUsers] = useState<User[]>([]);

  async function loadUsers() {
    const response = await fetch('/api/admin/users');
    if (response.ok) {
      setUsers(await response.json());
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function handleRoleChange(userId: string, role: 'USER' | 'ADMIN') {
    const response = await fetch(`/api/admin/users/${userId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role })
    });

    if (response.ok) {
      await loadUsers();
    }
  }

  async function handleDelete(userId: string) {
    const response = await fetch(`/api/admin/users/${userId}`, { method: 'DELETE' });
    if (response.ok) {
      await loadUsers();
    }
  }

  return (
    <div className="space-y-4">
      {users.map((user) => (
        <div key={user.id} className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-medium">{user.name}</p>
              <p className="text-sm text-slate-500">{user.email}</p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={user.role}
                onChange={(event) => handleRoleChange(user.id, event.target.value as 'USER' | 'ADMIN')}
                className="rounded-md border border-slate-300 px-2 py-1 text-sm"
              >
                <option value="USER">User</option>
                <option value="ADMIN">Admin</option>
              </select>
              <button
                type="button"
                onClick={() => handleDelete(user.id)}
                className="rounded-md border border-red-200 px-3 py-1 text-sm text-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
