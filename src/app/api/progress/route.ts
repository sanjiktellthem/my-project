import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { progressSchema } from '@/lib/validators';

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const parsed = progressSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: 'Invalid progress update' }, { status: 400 });
  }

  const record = await prisma.readingProgress.upsert({
    where: {
      userId_bookId: { userId: session.user.id, bookId: parsed.data.bookId }
    },
    update: { progress: parsed.data.progress },
    create: {
      userId: session.user.id,
      bookId: parsed.data.bookId,
      progress: parsed.data.progress
    }
  });

  return NextResponse.json(record);
}
