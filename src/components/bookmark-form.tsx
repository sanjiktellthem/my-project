'use client';

import { useState } from 'react';

export function BookmarkForm({ bookId }: { bookId: string }) {
  const [location, setLocation] = useState('');
  const [note, setNote] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    const response = await fetch('/api/bookmarks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bookId, location, note })
    });

    if (!response.ok) {
      setMessage('Unable to save bookmark.');
      return;
    }
    setLocation('');
    setNote('');
    setMessage('Bookmark saved.');
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-lg border border-slate-200 bg-white p-4">
      <h3 className="text-sm font-semibold">Add bookmark</h3>
      <input
        value={location}
        onChange={(event) => setLocation(event.target.value)}
        placeholder="Location (chapter, page, etc.)"
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
        required
      />
      <textarea
        value={note}
        onChange={(event) => setNote(event.target.value)}
        placeholder="Optional note"
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
      />
      <button type="submit" className="rounded-md bg-slate-900 px-3 py-2 text-sm text-white">
        Save bookmark
      </button>
      {message ? <p className="text-xs text-slate-500">{message}</p> : null}
    </form>
  );
}
