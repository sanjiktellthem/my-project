import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8)
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const bookSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(10),
  authorId: z.string().uuid(),
  genreId: z.string().uuid(),
  coverUrl: z.string().optional(),
  fileUrl: z.string().optional(),
  textContent: z.string().optional(),
  publishedAt: z.string().optional()
});

export const progressSchema = z.object({
  bookId: z.string().uuid(),
  progress: z.number().int().min(0).max(100)
});

export const bookmarkSchema = z.object({
  bookId: z.string().uuid(),
  location: z.string().min(1),
  note: z.string().optional()
});
