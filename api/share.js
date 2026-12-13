export default async function handler(req, res) {
  const { id } = req.query;
  if (!id) return res.status(400).send('ID Berita tidak ditemukan');

  try {
    // Ambil data berita dari Supabase
    const supaRes = await fetch(`https://pysoxcwbppsrtlfjsqkj.supabase.co/rest/v1/berita?id=eq.${id}&select=*`, {
      headers: {
        'apikey': 'sb_publishable_750Z066XzCcobxPwWLx-XA_hF5Tn82m',
        'Authorization': 'Bearer sb_publishable_750Z066XzCcobxPwWLx-XA_hF5Tn82m'
      }
    });
    const data = await supaRes.json();

    if (!data || data.length === 0) return res.status(404).send('Berita tidak ditemukan');
    
    const berita = data[0];

    // Kembalikan halaman HTML dengan Meta Tag (Open Graph) yang berisi Judul & Foto Asli
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.status(200).send(`
      <!DOCTYPE html>
      <html lang="id">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>${berita.judul} - Kepri News</title>
          
          <!-- KODE SAKTI UNTUK FACEBOOK -->
          <meta property="og:title" content="${berita.judul}" />
          <meta property="og:description" content="${berita.deskripsi.substring(0, 150).replace(/"/g, '&quot;')}..." />
          <meta property="og:image" content="${berita.gambar_url}" />
          <meta property="og:url" content="https://keprinews-news.vercel.app/api/share?id=${id}" />
          <meta property="og:type" content="article" />
          
          <!-- Otomatis pindah ke halaman asli setelah dibaca robot -->
          <meta http-equiv="refresh" content="0; url=/detail.html?id=${id}">
      </head>
      <body>
          <p>Mengalihkan ke berita...</p>
      </body>
      </html>
    `);
  } catch (error) {
    res.status(500).send('Terjadi kesalahan sistem');
  }
}
