import { NextResponse } from 'next/server';

export async function middleware(request) {
  const url = request.nextUrl;
  
  // Abaikan request internal kita sendiri agar tidak error (Infinite Loop)
  if (url.searchParams.get('bypass_middleware') === 'true') {
    return NextResponse.next();
  }

  if (url.pathname.startsWith('/detail.html')) {
    const userAgent = request.headers.get('user-agent') || '';
    // Mendeteksi apakah yang buka link adalah robot Facebook/WhatsApp
    const isBot = /facebookexternalhit|WhatsApp|Twitterbot|TelegramBot/i.test(userAgent);
    const id = url.searchParams.get('id');

    if (isBot && id) {
      try {
        // Ambil data berita dari database Supabase
        const res = await fetch(`https://pysoxcwbppsrtlfjsqkj.supabase.co/rest/v1/berita?id=eq.${id}&select=*`, {
          headers: {
            'apikey': 'sb_publishable_750Z066XzCcobxPwWLx-XA_hF5Tn82m',
            'Authorization': 'Bearer sb_publishable_750Z066XzCcobxPwWLx-XA_hF5Tn82m'
          }
        });
        const data = await res.json();

        if (data && data.length > 0) {
          const berita = data[0];
          
          // Ambil file HTML detail.html asli
          const htmlRes = await fetch(new URL('/detail.html?bypass_middleware=true', request.url));
          let html = await htmlRes.text();

          // Ganti judul di tab browser
          html = html.replace('<title>Baca Berita - Kepri News</title>', `<title>${berita.judul} - Kepri News</title>`);
          
          // Sisipkan kode Meta Tag (Open Graph) agar muncul gambar di Facebook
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

export const config = {
  matcher: '/detail.html',
};
