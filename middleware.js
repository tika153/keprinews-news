import { NextResponse } from 'next/server';

export const config = {
  matcher: ['/admin.html', '/detail.html']
};

export async function middleware(request) {
  const url = request.nextUrl;
  const path = url.pathname;

  // ==========================================
  // 1. KUNCI ADMIN (Seperti sebelumnya)
  // ==========================================
  if (path.startsWith('/admin.html')) {
    const authHeader = request.headers.get('authorization');
    const validAuth = 'Basic VElLQTpSQSDIQVNJQTEyMw=='; // TIKA / RAHASIA123

    if (authHeader !== validAuth) {
      return new NextResponse('Akses Ditolak.', {
        status: 401,
        headers: { 'WWW-Authenticate': 'Basic realm="Area Rahasia"' },
      });
    }
  }

  // ==========================================
  // 2. ROBOT OTOMATIS PREVIEW FACEBOOK (META TAGS)
  // ==========================================
  if (path.startsWith('/detail.html')) {
    const userAgent = request.headers.get('user-agent') || '';
    const isBot = /facebookexternalhit|WhatsApp|Twitterbot|TelegramBot/i.test(userAgent);
    const id = url.searchParams.get('id');

    if (isBot && id) {
      try {
        const res = await fetch(`https://pysoxcwbppsrtlfjsqkj.supabase.co/rest/v1/berita?id=eq.${id}&select=*`, {
          headers: {
            'apikey': 'sb_publishable_750Z066XzCcobxPwWLx-XA_hF5Tn82m',
            'Authorization': 'Bearer sb_publishable_750Z066XzCcobxPwWLx-XA_hF5Tn82m'
          }
        });
        const data = await res.json();
        
        if (data && data.length > 0) {
          const berita = data[0];
          const htmlRes = await fetch(new URL('/detail.html', request.url));
          let html = await htmlRes.text();

          html = html.replace('<title>Baca Berita - Kepri News</title>', `<title>${berita.judul} - Kepri News</title>`);
          
          const metaTags = `
            <meta property="og:title" content="${berita.judul}" />
            <meta property="og:description" content="${berita.deskripsi.substring(0, 150).replace(/"/g, '&quot;')}..." />
            <meta property="og:image" content="${berita.gambar_url}" />
            <meta property="og:url" content="${request.url}" />
            <meta property="og:type" content="article" />
          `;
          
          html = html.replace('</head>', `${metaTags}\n</head>`);

          return new NextResponse(html, {
            headers: { 'Content-Type': 'text/html; charset=utf-8' }
          });
        }
      } catch (error) {
        console.error("Gagal generate OG tags", error);
      }
    }
  }

  return NextResponse.next();
}
