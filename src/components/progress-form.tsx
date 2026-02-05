'use client';

import { useState } from 'react';

export function ProgressForm({ bookId, initialProgress }: { bookId: string; initialProgress: number }) {
  const [progress, setProgress] = useState(initialProgress);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    const response = await fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bookId, progress })
    });

    if (!response.ok) {
      setMessage('Unable to update progress.');
      return;
    }
    setMessage('Progress updated.');
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <label className="text-sm font-medium">Reading progress: {progress}%</label>
      <input
        type="range"
        min={0}
        max={100}
        value={progress}
        onChange={(event) => setProgress(Number(event.target.value))}
        className="w-full"
      />
      <button type="submit" className="rounded-md bg-brand-700 px-4 py-2 text-white">
        Save progress
      </button>
      {message ? <p className="text-xs text-slate-500">{message}</p> : null}
    </form>
  );
}
