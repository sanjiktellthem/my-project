import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const authorSchema = z.object({
  name: z.string().min(2),
  bio: z.string().optional()
});

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== 'ADMIN') {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  const body = await request.json();
  const parsed = authorSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: 'Invalid author payload' }, { status: 400 });
  }

  const author = await prisma.author.update({
    where: { id: params.id },
    data: { name: parsed.data.name, bio: parsed.data.bio }
  });

  return NextResponse.json(author);
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== 'ADMIN') {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  await prisma.author.delete({ where: { id: params.id } });
  return NextResponse.json({ status: 'deleted' });
}
