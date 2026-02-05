'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

export function SiteHeader() {
  const { data: session } = useSession();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="text-xl font-semibold text-slate-900">
          Online Library
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/books" className="text-slate-600 hover:text-slate-900">
            Catalog
          </Link>
          {session ? (
            <>
              <Link href="/me" className="text-slate-600 hover:text-slate-900">
                My Library
              </Link>
              {session.user?.role === 'ADMIN' ? (
                <Link href="/admin" className="text-slate-600 hover:text-slate-900">
                  Admin
                </Link>
              ) : null}
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: '/' })}
                className="rounded-md bg-slate-900 px-4 py-2 text-white hover:bg-slate-700"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link href="/auth/login" className="text-slate-600 hover:text-slate-900">
                Login
              </Link>
              <Link
                href="/auth/register"
                className="rounded-md bg-brand-700 px-4 py-2 text-white hover:bg-brand-500"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
