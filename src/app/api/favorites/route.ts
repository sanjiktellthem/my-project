import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const favoriteSchema = z.object({
  bookId: z.string().uuid()
});

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const parsed = favoriteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: 'Invalid request' }, { status: 400 });
  }

  const existing = await prisma.favorite.findUnique({
    where: { userId_bookId: { userId: session.user.id, bookId: parsed.data.bookId } }
  });

  if (existing) {
    await prisma.favorite.delete({ where: { id: existing.id } });
    return NextResponse.json({ status: 'removed' });
  }

  await prisma.favorite.create({
    data: { userId: session.user.id, bookId: parsed.data.bookId }
  });

  return NextResponse.json({ status: 'added' });
}
