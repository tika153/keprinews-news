const supabaseUrl = 'https://pysoxcwbppsrtlfjsqkj.supabase.co';
const supabaseKey = 'sb_publishable_750Z066XzCcobxPwWLx-XA_hF5Tn82m';
const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

const container = document.getElementById('news-container');

async function ambilBerita() {
    const { data: berita, error } = await supabaseClient
        .from('berita')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error:', error);
        return;
    }

    container.innerHTML = '';

    if (berita.length === 0) {
        container.innerHTML = '<p style="text-align:center;">Belum ada berita. Silakan upload dari Dashboard Admin.</p>';
        return;
    }

    berita.forEach(item => {
        // Membuat format tanggal Indonesia (Contoh: 13 Desember 2026, 10:15)
        const tanggalObj = new Date(item.created_at);
        const tanggalFormat = tanggalObj.toLocaleDateString('id-ID', {
            day: 'numeric', month: 'long', year: 'numeric'
        });
        const jamFormat = tanggalObj.toLocaleTimeString('id-ID', {
            hour: '2-digit', minute: '2-digit'
        }).replace('.', ':');

        // Cek apakah file yang diupload adalah video atau gambar
        const isVideo = item.gambar_url.match(/\.(mp4|webm|ogg|mov)$/i);
        const mediaHtml = isVideo 
            ? `<video src="${item.gambar_url}" controls style="width:100%; height:180px; object-fit:cover;"></video>`
            : `<img src="${item.gambar_url}" alt="Foto Berita">`;

        const card = document.createElement('div');
        card.className = 'news-card';
        card.innerHTML = `
            ${mediaHtml}
            <div class="news-card-content">
                <h3>${item.judul}</h3>
                <div style="font-size: 0.75rem; color: #888; margin-bottom: 10px;">
                    📅 ${tanggalFormat} | 🕒 ${jamFormat} WIB | ✍️ Admin
                </div>
                <p>${item.deskripsi}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

ambilBerita();
