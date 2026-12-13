import { NextResponse } from 'next/server';

export function middleware(request) {
  if (request.nextUrl.pathname.startsWith('/admin.html')) {
    const authHeader = request.headers.get('authorization');
    const validAuth = 'Basic VElLQTpSQSDIQVNJQTEyMw=='; // TIKA / RAHASIA123

    if (authHeader !== validAuth) {
      return new NextResponse('Akses Ditolak.', {
        status: 401,
        headers: { 'WWW-Authenticate': 'Basic realm="Area Rahasia"' },
      });
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: '/admin.html',
};
