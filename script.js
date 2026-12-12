const beritaData = [
    {
        judul: "Pemkab Karimun Bangun Jembatan Rp 80 M",
        deskripsi: "Proyek pembangunan jembatan di Pulau Jang resmi dimulai hari ini...",
        gambar: "https://picsum.photos/seed/karimun/400/200"
    },
    {
        judul: "Wisata Bahari Kepri Kembali Dibuka",
        deskripsi: "Pemerintah provinsi resmi membuka kembali destinasi wisata bahari...",
        gambar: "https://picsum.photos/seed/pantai/400/200"
    },
    {
        judul: "Harga Ikan di Batam Mulai Turun",
        deskripsi: "Menjelang akhir bulan, harga komoditas laut di pasar tradisional...",
        gambar: "https://picsum.photos/seed/pasar/400/200"
    }
];

const container = document.getElementById('news-container');

beritaData.forEach(berita => {
    const card = document.createElement('div');
    card.className = 'news-card';
    card.innerHTML = `
        <img src="${berita.gambar}" alt="Foto Berita">
        <div class="news-card-content">
            <h3>${berita.judul}</h3>
            <p>${berita.deskripsi}</p>
        </div>
    `;
    container.appendChild(card);
});
