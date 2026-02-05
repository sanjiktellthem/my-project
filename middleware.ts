import { withAuth } from 'next-auth/middleware';

export default withAuth({
  callbacks: {
    authorized({ token, req }) {
      const pathname = req.nextUrl.pathname;
      if (pathname.startsWith('/admin')) {
        return token?.role === 'ADMIN';
      }
      if (pathname.startsWith('/me') || pathname.startsWith('/reader')) {
        return !!token;
      }
      return true;
    }
  }
});

export const config = {
  matcher: ['/admin/:path*', '/me', '/reader/:path*']
};
