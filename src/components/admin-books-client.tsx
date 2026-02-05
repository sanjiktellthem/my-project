'use client';

import { useEffect, useState } from 'react';

type Author = { id: string; name: string; bio?: string | null };

type Genre = { id: string; name: string };

type Book = {
  id: string;
  title: string;
  description: string;
  author: Author;
  genre: Genre;
  authorId: string;
  genreId: string;
  coverUrl?: string | null;
  fileUrl?: string | null;
  textContent?: string | null;
};

export function AdminBooksClient() {
  const [books, setBooks] = useState<Book[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function loadData() {
    const [booksRes, authorsRes, genresRes] = await Promise.all([
      fetch('/api/admin/books'),
      fetch('/api/admin/authors'),
      fetch('/api/admin/genres')
    ]);

    if (booksRes.ok) {
      setBooks(await booksRes.json());
    }
    if (authorsRes.ok) {
      setAuthors(await authorsRes.json());
    }
    if (genresRes.ok) {
      setGenres(await genresRes.json());
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleUpload(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    const response = await fetch('/api/admin/upload', {
      method: 'POST',
      body: formData
    });
    if (!response.ok) {
      throw new Error('Upload failed');
    }
    const data = await response.json();
    return data.filePath as string;
  }

  async function handleCreate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage(null);
    const formData = new FormData(event.currentTarget);
    const coverFile = formData.get('cover') as File | null;
    const bookFile = formData.get('file') as File | null;

    let coverUrl: string | undefined;
    let fileUrl: string | undefined;

    try {
      if (coverFile && coverFile.size > 0) {
        coverUrl = await handleUpload(coverFile);
      }
      if (bookFile && bookFile.size > 0) {
        fileUrl = await handleUpload(bookFile);
      }
    } catch {
      setMessage('Upload failed.');
      setLoading(false);
      return;
    }

    const payload = {
      title: String(formData.get('title')),
      description: String(formData.get('description')),
      authorId: String(formData.get('authorId')),
      genreId: String(formData.get('genreId')),
      textContent: String(formData.get('textContent')),
      coverUrl,
      fileUrl
    };

    const response = await fetch('/api/admin/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      setMessage('Unable to create book.');
    } else {
      setMessage('Book created.');
      event.currentTarget.reset();
      await loadData();
    }
    setLoading(false);
  }

  async function handleUpdateBook(event: React.FormEvent<HTMLFormElement>, bookId: string) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = {
      title: String(formData.get('title')),
      description: String(formData.get('description')),
      authorId: String(formData.get('authorId')),
      genreId: String(formData.get('genreId')),
      textContent: String(formData.get('textContent')),
      coverUrl: String(formData.get('coverUrl')) || undefined,
      fileUrl: String(formData.get('fileUrl')) || undefined
    };
    const response = await fetch(`/api/admin/books/${bookId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (response.ok) {
      await loadData();
    }
  }

  async function handleDelete(bookId: string) {
    const response = await fetch(`/api/admin/books/${bookId}`, { method: 'DELETE' });
    if (response.ok) {
      await loadData();
    }
  }

  async function handleCreateAuthor(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get('name')),
      bio: String(formData.get('bio'))
    };
    const response = await fetch('/api/admin/authors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (response.ok) {
      event.currentTarget.reset();
      await loadData();
    }
  }

  async function handleUpdateAuthor(event: React.FormEvent<HTMLFormElement>, authorId: string) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get('name')),
      bio: String(formData.get('bio'))
    };
    const response = await fetch(`/api/admin/authors/${authorId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (response.ok) {
      await loadData();
    }
  }

  async function handleDeleteAuthor(authorId: string) {
    const response = await fetch(`/api/admin/authors/${authorId}`, { method: 'DELETE' });
    if (response.ok) {
      await loadData();
    }
  }

  async function handleCreateGenre(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = { name: String(formData.get('name')) };
    const response = await fetch('/api/admin/genres', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (response.ok) {
      event.currentTarget.reset();
      await loadData();
    }
  }

  async function handleUpdateGenre(event: React.FormEvent<HTMLFormElement>, genreId: string) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = { name: String(formData.get('name')) };
    const response = await fetch(`/api/admin/genres/${genreId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (response.ok) {
      await loadData();
    }
  }

  async function handleDeleteGenre(genreId: string) {
    const response = await fetch(`/api/admin/genres/${genreId}`, { method: 'DELETE' });
    if (response.ok) {
      await loadData();
    }
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleCreate} className="space-y-4 rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Add new book</h2>
        {message ? <p className="text-sm text-slate-600">{message}</p> : null}
        <div className="grid gap-4 md:grid-cols-2">
          <input name="title" placeholder="Title" required className="rounded-md border border-slate-300 px-3 py-2" />
          <select name="authorId" required className="rounded-md border border-slate-300 px-3 py-2">
            <option value="">Select author</option>
            {authors.map((author) => (
              <option key={author.id} value={author.id}>
                {author.name}
              </option>
            ))}
          </select>
          <select name="genreId" required className="rounded-md border border-slate-300 px-3 py-2">
            <option value="">Select genre</option>
            {genres.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>
          <input name="cover" type="file" accept="image/*" className="text-sm" />
          <input name="file" type="file" accept="application/pdf,application/epub+zip" className="text-sm" />
        </div>
        <textarea
          name="description"
          placeholder="Description"
          required
          className="w-full rounded-md border border-slate-300 px-3 py-2"
        />
        <textarea
          name="textContent"
          placeholder="Optional text content"
          className="w-full rounded-md border border-slate-300 px-3 py-2"
        />
        <button type="submit" disabled={loading} className="rounded-md bg-brand-700 px-4 py-2 text-white">
          {loading ? 'Saving...' : 'Create book'}
        </button>
      </form>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Authors</h2>
          <form onSubmit={handleCreateAuthor} className="space-y-2 rounded-lg border border-slate-200 bg-white p-4">
            <input name="name" placeholder="Author name" required className="w-full rounded-md border border-slate-300 px-3 py-2" />
            <textarea name="bio" placeholder="Bio" className="w-full rounded-md border border-slate-300 px-3 py-2" />
            <button type="submit" className="rounded-md bg-slate-900 px-3 py-2 text-sm text-white">
              Add author
            </button>
          </form>
          {authors.map((author) => (
            <form
              key={author.id}
              onSubmit={(event) => handleUpdateAuthor(event, author.id)}
              className="space-y-2 rounded-lg border border-slate-200 bg-white p-4"
            >
              <input
                name="name"
                defaultValue={author.name}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
              <textarea
                name="bio"
                defaultValue={author.bio ?? ''}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
              <div className="flex gap-2">
                <button type="submit" className="rounded-md bg-brand-700 px-3 py-1 text-sm text-white">
                  Update
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteAuthor(author.id)}
                  className="rounded-md border border-red-200 px-3 py-1 text-sm text-red-600"
                >
                  Delete
                </button>
              </div>
            </form>
          ))}
        </div>
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Genres</h2>
          <form onSubmit={handleCreateGenre} className="space-y-2 rounded-lg border border-slate-200 bg-white p-4">
            <input name="name" placeholder="Genre name" required className="w-full rounded-md border border-slate-300 px-3 py-2" />
            <button type="submit" className="rounded-md bg-slate-900 px-3 py-2 text-sm text-white">
              Add genre
            </button>
          </form>
          {genres.map((genre) => (
            <form
              key={genre.id}
              onSubmit={(event) => handleUpdateGenre(event, genre.id)}
              className="space-y-2 rounded-lg border border-slate-200 bg-white p-4"
            >
              <input
                name="name"
                defaultValue={genre.name}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
              <div className="flex gap-2">
                <button type="submit" className="rounded-md bg-brand-700 px-3 py-1 text-sm text-white">
                  Update
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteGenre(genre.id)}
                  className="rounded-md border border-red-200 px-3 py-1 text-sm text-red-600"
                >
                  Delete
                </button>
              </div>
            </form>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Existing books</h2>
        <div className="space-y-3">
          {books.map((book) => (
            <details key={book.id} className="rounded-lg border border-slate-200 bg-white p-4">
              <summary className="flex cursor-pointer items-center justify-between">
                <div>
                  <p className="font-medium">{book.title}</p>
                  <p className="text-sm text-slate-500">
                    {book.author.name} · {book.genre.name}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(book.id)}
                  className="rounded-md border border-red-200 px-3 py-1 text-sm text-red-600"
                >
                  Delete
                </button>
              </summary>
              <form
                onSubmit={(event) => handleUpdateBook(event, book.id)}
                className="mt-4 space-y-2 border-t border-slate-100 pt-4"
              >
                <input
                  name="title"
                  defaultValue={book.title}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                <textarea
                  name="description"
                  defaultValue={book.description}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                <select name="authorId" defaultValue={book.authorId} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
                  {authors.map((author) => (
                    <option key={author.id} value={author.id}>
                      {author.name}
                    </option>
                  ))}
                </select>
                <select name="genreId" defaultValue={book.genreId} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
                  {genres.map((genre) => (
                    <option key={genre.id} value={genre.id}>
                      {genre.name}
                    </option>
                  ))}
                </select>
                <input
                  name="coverUrl"
                  defaultValue={book.coverUrl ?? ''}
                  placeholder="Cover file name"
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  name="fileUrl"
                  defaultValue={book.fileUrl ?? ''}
                  placeholder="Book file name"
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                <textarea
                  name="textContent"
                  defaultValue={book.textContent ?? ''}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                <button type="submit" className="rounded-md bg-brand-700 px-3 py-1 text-sm text-white">
                  Update book
                </button>
              </form>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
