# Online Library

A production-ready Online Library web application built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Prisma**, and **PostgreSQL**.

## Features
- User authentication with NextAuth (credentials + JWT sessions).
- Book catalog with search, filters, sorting, and book detail pages.
- My Library dashboard with favorites, reading progress, and bookmarks.
- Admin panel for books, authors, genres, and users (role-based access control).
- File uploads for book covers and PDFs/EPUBs (stored locally in `/uploads`).
- Input validation with Zod, password hashing with bcrypt, and rate-limited registration.

---

## Getting Started

### 1) Install dependencies
```bash
npm install
```

### 2) Start PostgreSQL via Docker
```bash
docker-compose up -d
```

### 3) Configure environment variables
Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```
Update `NEXTAUTH_SECRET` with a secure value.

### 4) Run migrations and seed data
```bash
npm run prisma:migrate
npm run prisma:seed
```

### 5) Start the development server
```bash
npm run dev
```
Open `http://localhost:3000`.

---

## Default Admin Credentials
- **Email:** `admin@library.com`
- **Password:** `Admin123!`

---

## Scripts
- `npm run dev` - Start Next.js development server.
- `npm run build` - Production build.
- `npm run start` - Start production server.
- `npm run prisma:migrate` - Run Prisma migrations.
- `npm run prisma:seed` - Seed the database.

---

## Environment Variables
| Name | Description |
|------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | Secret for NextAuth JWT |
| `NEXTAUTH_URL` | Base URL for auth callbacks |
| `UPLOAD_DIR` | Absolute path for uploads |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window (ms) |
| `RATE_LIMIT_MAX` | Max requests in window |

---

## Authentication & Authorization
- **NextAuth Credentials provider** handles login. Passwords are securely hashed with bcrypt.
- **JWT sessions** keep requests stateless and simple for server actions/routes.
- **RBAC**: Users are assigned `USER` or `ADMIN` roles, enforced in middleware and API routes.

---

## Routes Overview
### Public
- `/` - Landing page
- `/books` - Catalog with filters and search
- `/books/[id]` - Book detail
- `/auth/login` - Login
- `/auth/register` - Registration

### Authenticated
- `/reader/[id]` - Reader view + progress tracking
- `/me` - Favorites, progress, and bookmarks

### Admin
- `/admin` - Dashboard
- `/admin/books` - Manage books, uploads
- `/admin/users` - Manage users

### API
- `/api/auth/[...nextauth]` - Auth (NextAuth)
- `/api/auth/register` - Registration
- `/api/books` - Catalog query
- `/api/books/[id]` - Book details
- `/api/favorites` - Toggle favorites
- `/api/progress` - Save progress
- `/api/bookmarks` - Save bookmarks
- `/api/admin/books` - Admin CRUD for books
- `/api/admin/authors` - Admin CRUD for authors
- `/api/admin/genres` - Admin CRUD for genres
- `/api/admin/users` - Admin CRUD for users
- `/api/admin/upload` - Upload book files/covers
- `/api/files/[filename]` - Protected file access

---

## Database Entities
- **User**: login credentials, role, favorites, bookmarks, progress
- **Author**: author profiles
- **Genre**: book categorization
- **Book**: title, description, author, genre, file/text content
- **Favorite**: user-book favorites
- **ReadingProgress**: progress tracking
- **Bookmark**: saved reading locations
