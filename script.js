const container = document.getElementById('news-container');

// Menyedot berita Hiburan/Artis terbaru dari CNN Indonesia
fetch('https://api.rss2json.com/v1/api.json?rss_url=https://www.cnnindonesia.com/hiburan/rss')
    .then(response => response.json())
    .then(data => {
        // Ambil 6 berita teratas
        const beritaData = data.items.slice(0, 6);

        beritaData.forEach(berita => {
            // Membersihkan teks dari tag HTML
            const deskripsiBersih = berita.description.replace(/<[^>]*>?/gm, '').substring(0, 90) + '...';
            // Gambar cadangan jika berita tidak punya gambar
            const gambarBerita = berita.thumbnail ? berita.thumbnail : 'https://picsum.photos/seed/berita/400/200';

            const card = document.createElement('div');
            card.className = 'news-card';
            card.innerHTML = `
                <img src="${gambarBerita}" alt="Foto Berita">
                <div class="news-card-content">
                    <h3><a href="${berita.link}" target="_blank" style="text-decoration:none; color:#e8202a;">${berita.title}</a></h3>
                    <p>${deskripsiBersih}</p>
                </div>
            `;
            container.appendChild(card);
        });
    })
    .catch(error => {
        console.error('Error:', error);
    });
