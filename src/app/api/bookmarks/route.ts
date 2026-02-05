import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { bookmarkSchema } from '@/lib/validators';

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const parsed = bookmarkSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: 'Invalid bookmark data' }, { status: 400 });
  }

  const bookmark = await prisma.bookmark.create({
    data: {
      userId: session.user.id,
      bookId: parsed.data.bookId,
      location: parsed.data.location,
      note: parsed.data.note
    }
  });

  return NextResponse.json(bookmark);
}
