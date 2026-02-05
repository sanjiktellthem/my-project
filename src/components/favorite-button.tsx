'use client';

import { useSession } from 'next-auth/react';
import { useState } from 'react';
import Link from 'next/link';

export function FavoriteButton({ bookId }: { bookId: string }) {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleFavorite() {
    setLoading(true);
    setMessage(null);
    const response = await fetch('/api/favorites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bookId })
    });
    setLoading(false);
    if (!response.ok) {
      setMessage('Unable to update favorites.');
      return;
    }
    const data = await response.json();
    setMessage(data.status === 'added' ? 'Added to favorites.' : 'Removed from favorites.');
  }

  if (!session) {
    return (
      <Link
        href="/auth/login"
        className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
      >
        Sign in to favorite
      </Link>
    );
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleFavorite}
        disabled={loading}
        className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
      >
        {loading ? 'Saving...' : 'Toggle favorite'}
      </button>
      {message ? <p className="text-xs text-slate-500">{message}</p> : null}
    </div>
  );
}
