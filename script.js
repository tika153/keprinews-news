const supabaseUrl = 'https://pysoxcwbppsrtlfjsqkj.supabase.co';
const supabaseKey = 'sb_publishable_750Z066XzCcobxPwWLx-XA_hF5Tn82m';
const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

// ==========================================
// 1. AMBIL BERITA DAERAH DARI SUPABASE (ADMIN)
// ==========================================
async function ambilBeritaDatabase() {
    const container = document.getElementById('news-container');
    const { data: berita, error } = await supabaseClient.from('berita').select('*').order('created_at', { ascending: false });

    if (error) return;
    container.innerHTML = '';
    
    if (berita.length === 0) { 
        container.innerHTML = '<p style="text-align:center;">Belum ada berita. Silakan upload dari Dashboard Admin.</p>'; 
        return; 
    }

    berita.forEach(item => {
        const tanggalObj = new Date(item.created_at);
        const tanggalFormat = tanggalObj.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
        const jamFormat = tanggalObj.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace('.', ':');
        
        const isVideo = item.gambar_url.match(/\.(mp4|webm|ogg|mov)$/i);
        const mediaHtml = isVideo 
            ? `<video src="${item.gambar_url}" controls style="width:100%; height:180px; object-fit:cover;"></video>` 
            : `<img src="${item.gambar_url}" alt="Foto Berita">`;
            
        let teksPendek = item.deskripsi.length > 100 ? item.deskripsi.substring(0, 100) + '...' : item.deskripsi;

        const card = document.createElement('div');
        card.className = 'news-card';
        card.innerHTML = `
            ${mediaHtml}
            <div class="news-card-content">
                <h3>${item.judul}</h3>
                <div style="font-size: 0.75rem; color: #888; margin-bottom: 10px;">📅 ${tanggalFormat} | 🕒 ${jamFormat} WIB | ✍️ Admin</div>
                <p>${teksPendek}</p>
                <a href="detail.html?id=${item.id}" class="read-more">Baca Selengkapnya &rarr;</a>
            </div>`;
        container.appendChild(card);
    });
}

// ==========================================
// 2. AMBIL BERITA OTOMATIS (NASIONAL, HIBURAN, OLAHRAGA)
// ==========================================
function buatKartuOtomatis(beritaData, containerId, labelKategori) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (!beritaData || beritaData.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#888;">Berita sedang dimuat atau tidak tersedia.</p>';
        return;
    }

    beritaData.forEach(item => {
        const tanggalObj = new Date(item.pubDate);
        const tanggalFormat = tanggalObj.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
        const deskripsi = item.description.replace(/<[^>]*>?/gm, '').substring(0, 100) + '...';
        const gambar = item.thumbnail; 
        
        const card = document.createElement('div');
        card.className = 'news-card';
        card.innerHTML = `
            ${gambar ? `<img src="${gambar}" alt="Foto Berita">` : ''}
            <div class="news-card-content">
                <h3><a href="${item.link}" target="_blank" style="color:#e8202a; text-decoration:none;">${item.title}</a></h3>
                <div style="font-size: 0.75rem; color: #888; margin-bottom: 10px;">📅 ${tanggalFormat} | 🌐 ${labelKategori}</div>
                <p>${deskripsi}</p>
                <a href="${item.link}" target="_blank" class="read-more">Baca di Sumber Asli &rarr;</a>
            </div>`;
        container.appendChild(card);
    });
}

async function ambilBeritaOtomatis() {
    try {
        // Hiburan
        const resSelebriti = await fetch('https://api.rss2json.com/v1/api.json?rss_url=https://www.cnnindonesia.com/hiburan/rss');
        buatKartuOtomatis((await resSelebriti.json()).items.slice(0, 3), 'auto-selebriti', 'Hiburan');
    } catch (e) { console.log("Error Hiburan"); }

    try {
        // Nasional
        const resNasional = await fetch('https://api.rss2json.com/v1/api.json?rss_url=https://www.cnnindonesia.com/nasional/rss');
        buatKartuOtomatis((await resNasional.json()).items.slice(0, 3), 'auto-nasional', 'Nasional');
    } catch (e) { console.log("Error Nasional"); }

    try {
        // Olahraga (Pakai CNN Olahraga agar lebih stabil)
        const resOlahraga = await fetch('https://api.rss2json.com/v1/api.json?rss_url=https://www.cnnindonesia.com/olahraga/rss');
        buatKartuOtomatis((await resOlahraga.json()).items.slice(0, 3), 'auto-olahraga', 'Olahraga');
    } catch (e) { console.log("Error Olahraga"); }
}

// Jalankan semua fungsi
ambilBeritaDatabase();
ambilBeritaOtomatis();
