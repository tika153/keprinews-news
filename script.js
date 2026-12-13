// Kunci Rahasia Supabase Tika
const supabaseUrl = 'https://pysoxcwbppsrtlfjsqkj.supabase.co';
const supabaseKey = 'sb_publishable_750Z066XzCcobxPwWLx-XA_hF5Tn82m';
const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

const container = document.getElementById('news-container');

// Fungsi mengambil berita dari Database Supabase
async function ambilBerita() {
    const { data: berita, error } = await supabaseClient
        .from('berita')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error:', error);
        return;
    }

    container.innerHTML = ''; // Menghapus tulisan loading atau foto bohongan

    if (berita.length === 0) {
        container.innerHTML = '<p style="text-align:center;">Belum ada berita. Silakan upload dari Dashboard Admin.</p>';
        return;
    }

    berita.forEach(item => {
        const card = document.createElement('div');
        card.className = 'news-card';
        card.innerHTML = `
            <img src="${item.gambar_url}" alt="Foto Berita">
            <div class="news-card-content">
                <h3>${item.judul}</h3>
                <p>${item.deskripsi}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

// Jalankan fungsi saat halaman dibuka
ambilBerita();
