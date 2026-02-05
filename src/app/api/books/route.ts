import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q') ?? '';
  const genre = searchParams.get('genre');
  const author = searchParams.get('author');
  const sort = searchParams.get('sort') ?? 'newest';

  const orderBy =
    sort === 'popular'
      ? { favorites: { _count: 'desc' } }
      : sort === 'title'
      ? { title: 'asc' }
      : { createdAt: 'desc' };

  const books = await prisma.book.findMany({
    where: {
      title: { contains: query, mode: 'insensitive' },
      ...(genre ? { genreId: genre } : {}),
      ...(author ? { authorId: author } : {})
    },
    orderBy,
    include: { author: true, genre: true }
  });

  return NextResponse.json(books);
}
