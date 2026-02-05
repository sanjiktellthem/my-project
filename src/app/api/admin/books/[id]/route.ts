import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { bookSchema } from '@/lib/validators';

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== 'ADMIN') {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  const body = await request.json();
  const parsed = bookSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: 'Invalid book payload' }, { status: 400 });
  }

  const book = await prisma.book.update({
    where: { id: params.id },
    data: {
      title: parsed.data.title,
      description: parsed.data.description,
      authorId: parsed.data.authorId,
      genreId: parsed.data.genreId,
      coverUrl: parsed.data.coverUrl,
      fileUrl: parsed.data.fileUrl,
      textContent: parsed.data.textContent,
      publishedAt: parsed.data.publishedAt ? new Date(parsed.data.publishedAt) : undefined
    }
  });

  return NextResponse.json(book);
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== 'ADMIN') {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  await prisma.book.delete({ where: { id: params.id } });
  return NextResponse.json({ status: 'deleted' });
}
