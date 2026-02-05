import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('Admin123!', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@library.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@library.com',
      password,
      role: 'ADMIN'
    }
  });

  const [genreFantasy, genreTech, genreHistory] = await Promise.all([
    prisma.genre.upsert({
      where: { name: 'Fantasy' },
      update: {},
      create: { name: 'Fantasy' }
    }),
    prisma.genre.upsert({
      where: { name: 'Technology' },
      update: {},
      create: { name: 'Technology' }
    }),
    prisma.genre.upsert({
      where: { name: 'History' },
      update: {},
      create: { name: 'History' }
    })
  ]);

  const [authorA, authorB, authorC] = await Promise.all([
    prisma.author.upsert({
      where: { name: 'Lena Hart' },
      update: {},
      create: { name: 'Lena Hart', bio: 'Award-winning fantasy writer with a love for immersive worlds.' }
    }),
    prisma.author.upsert({
      where: { name: 'Marco Voss' },
      update: {},
      create: { name: 'Marco Voss', bio: 'Product engineer and educator focused on human-centered technology.' }
    }),
    prisma.author.upsert({
      where: { name: 'Elena Novik' },
      update: {},
      create: { name: 'Elena Novik', bio: 'Historian exploring forgotten stories of cities and trade routes.' }
    })
  ]);

  await prisma.book.createMany({
    data: [
      {
        title: 'The Skybound Atlas',
        description: 'A cartographer uncovers a hidden sky archipelago and must decide who can access it.',
        authorId: authorA.id,
        genreId: genreFantasy.id,
        textContent: 'Chapter 1: The atlas shimmered as the clouds rolled beneath the airship...'
      },
      {
        title: 'Signals & Stories',
        description: 'A modern guide to building trustworthy digital products.',
        authorId: authorB.id,
        genreId: genreTech.id,
        textContent: 'Foreword: Technology is a promise we make to each other...'
      },
      {
        title: 'Merchants of the Dawn',
        description: 'An exploration of early trade networks and the people who powered them.',
        authorId: authorC.id,
        genreId: genreHistory.id,
        textContent: 'Introduction: Dawn markets were the heartbeat of the ancient world...'
      }
    ],
    skipDuplicates: true
  });

  await prisma.favorite.create({
    data: {
      userId: admin.id,
      bookId: (await prisma.book.findFirst({ where: { title: 'The Skybound Atlas' } }))?.id ?? ''
    }
  }).catch(() => undefined);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
