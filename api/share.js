export default async function handler(req, res) {
  const { id } = req.query;
  if (!id) return res.status(400).send('ID Berita tidak ditemukan');

  try {
    // 1. Ambil data dari Supabase
    const supaRes = await fetch(`https://pysoxcwbppsrtlfjsqkj.supabase.co/rest/v1/berita?id=eq.${id}&select=*`, {
      headers: {
        'apikey': 'sb_publishable_750Z066XzCcobxPwWLx-XA_hF5Tn82m',
        'Authorization': 'Bearer sb_publishable_750Z066XzCcobxPwWLx-XA_hF5Tn82m'
      }
    });
    const data = await supaRes.json();

    if (!data || data.length === 0) return res.status(404).send('Berita tidak ditemukan');
    
    const berita = data[0];
    
    // 2. Cek apakah yang buka adalah Robot Facebook/WhatsApp
    const userAgent = req.headers['user-agent'] || '';
    const isBot = /facebookexternalhit|WhatsApp|Twitterbot|TelegramBot/i.test(userAgent);

    if (isBot) {
      // Jika Robot: Tampilkan HTML berisi Judul & Gambar (OG Tags)
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.status(200).send(`
        <!DOCTYPE html>
        <html lang="id">
        <head>
            <meta charset="UTF-8">
            <title>${berita.judul} - Kepri News</title>
            <meta property="og:title" content="${berita.judul}" />
            <meta property="og:description" content="${berita.deskripsi.substring(0, 150).replace(/"/g, '&quot;')}..." />
            <meta property="og:image" content="${berita.gambar_url}" />
            <meta property="og:url" content="https://keprinews-news.vercel.app/api/share?id=${id}" />
            <meta property="og:type" content="article" />
        </head>
        <body></body>
        </html>
      `);
    } else {
      // Jika Manusia biasa: Langsung alihkan ke halaman berita asli
      res.redirect(302, `/detail.html?id=${id}`);
    }
  } catch (error) {
    res.status(500).send('Terjadi kesalahan sistem');
  }
}
