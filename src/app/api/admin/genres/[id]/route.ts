import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const genreSchema = z.object({
  name: z.string().min(2)
});

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== 'ADMIN') {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  const body = await request.json();
  const parsed = genreSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: 'Invalid genre payload' }, { status: 400 });
  }

  const genre = await prisma.genre.update({
    where: { id: params.id },
    data: { name: parsed.data.name }
  });

  return NextResponse.json(genre);
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== 'ADMIN') {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  await prisma.genre.delete({ where: { id: params.id } });
  return NextResponse.json({ status: 'deleted' });
}
