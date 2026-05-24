export interface NewsItem {
  id: string;
  title: string;
  date: string;
  author: string;
  category: "Pengumuman" | "Kegiatan" | "Pemberdayaan" | "Kesehatan" | "Pendidikan";
  summary: string;
  content: string;
  image: string;
  tags: string[];
  readTime: string;
}

export const newsData: NewsItem[] = [
  {
    id: "blt-tahap-3-2026",
    title: "Penyaluran BLT Dana Desa Tahap 3 Tahun 2026",
    date: "14 Mei 2026",
    author: "Sekretariat Desa",
    category: "Pengumuman",
    summary: "Pemerintah Desa Datar akan menyalurkan BLT Tahap 3 pada Senin, 18 Mei 2026 di Balai Desa. Harap semua penerima membawa KTP asli.",
    content: `
      <p>Pemerintah Desa Datar secara resmi mengumumkan jadwal penyaluran Bantuan Langsung Tunai (BLT) Dana Desa untuk Tahap 3 Tahun Anggaran 2026. Penyaluran ini merupakan bagian dari upaya pemerintah dalam menjaga daya beli masyarakat dan meringankan beban ekonomi warga kurang mampu.</p>
      
      <p>Berdasarkan hasil musyawarah desa, terdapat 120 Keluarga Penerima Manfaat (KPM) yang berhak menerima bantuan ini. Setiap KPM akan menerima bantuan tunai sebesar Rp 300.000 (Tiga Ratus Ribu Rupiah).</p>
      
      <h3>Jadwal Pelaksanaan:</h3>
      <ul>
        <li><strong>Hari/Tanggal:</strong> Senin, 18 Mei 2026</li>
        <li><strong>Waktu:</strong> 08.00 WIB s/d Selesai</li>
        <li><strong>Tempat:</strong> Aula Balai Desa Datar</li>
      </ul>

      <h3>Persyaratan Pengambilan:</h3>
      <p>Warga diwajibkan membawa dokumen asli berikut untuk proses verifikasi di lokasi:</p>
      <ol>
        <li>Kartu Tanda Penduduk (KTP) Elektronik asli.</li>
        <li>Kartu Keluarga (KK) asli.</li>
        <li>Surat Undangan dari Pemerintah Desa.</li>
      </ol>

      <p>Bagi KPM yang sakit atau lanjut usia dan tidak memungkinkan untuk hadir di Balai Desa, petugas dari Pemerintah Desa akan melakukan kunjungan langsung (door-to-door) ke rumah penerima setelah proses di balai desa selesai.</p>

      <p>Demikian pengumuman ini disampaikan untuk menjadi perhatian bagi seluruh warga penerima manfaat. Kami menghimbau warga untuk tetap tertib saat proses antrean berlangsung.</p>
    `,
    image: "/desa-datar-hero.png",
    tags: ["BLT", "Dana Desa", "Bantuan Sosial"],
    readTime: "3 menit"
  },
  {
    id: "kerja-bakti-saluran-air",
    title: "Kerja Bakti Bersih Saluran Air Menjelang Musim Hujan",
    date: "10 Mei 2026",
    author: "Kepala Dusun Tanetang",
    category: "Kegiatan",
    summary: "Warga RW 03 dihimbau ikut kerja bakti membersihkan saluran irigasi utama pada Selasa, 19 Mei 2026 untuk mencegah banjir.",
    content: `
      <p>Dalam rangka mengantisipasi datangnya musim penghujan dan mencegah terjadinya genangan air di area pemukiman, Pemerintah Desa Datar bersama warga RW 03 Dusun Tanetang akan mengadakan kegiatan kerja bakti massal.</p>
      
      <p>Fokus utama kegiatan kali ini adalah pembersihan saluran irigasi primer yang melintasi area persawahan dan pemukiman warga. Diketahui saat ini kondisi saluran banyak terdapat sedimen lumpur dan sampah plastik yang menghambat aliran air.</p>
      
      <h3>Detail Kegiatan:</h3>
      <ul>
        <li><strong>Waktu:</strong> Selasa, 19 Mei 2026</li>
        <li><strong>Titik Kumpul:</strong> Pos Ronda RW 03</li>
        <li><strong>Peralatan:</strong> Cangkul, sabit, dan karung sampah</li>
      </ul>

      <p>Kepala Desa Datar, Bapak Murlawa, SE, menekankan pentingnya gotong royong ini. "Kita harus proaktif menjaga lingkungan kita sendiri. Dengan saluran yang bersih, risiko banjir bisa kita minimalisir dan sanitasi warga juga menjadi lebih baik," ujarnya.</p>

      <p>Diharapkan setidaknya satu perwakilan dari setiap rumah dapat berpartisipasi dalam kegiatan ini. Setelah kegiatan selesai, akan diadakan makan bersama sebagai bentuk apresiasi atas kebersamaan warga.</p>
    `,
    image: "/desa-datar-hero.png",
    tags: ["Gotong Royong", "Lingkungan", "Musim Hujan"],
    readTime: "2 menit"
  },
  {
    id: "pelatihan-digital-marketing-umkm",
    title: "Pelatihan Digital Marketing Gratis untuk UMKM Desa",
    date: "05 Mei 2026",
    author: "Bidang Pemberdayaan",
    category: "Pemberdayaan",
    summary: "Pendaftaran pelatihan digital marketing gratis bagi pelaku UMKM telah dibuka. Kuota terbatas untuk 30 peserta.",
    content: `
      <p>Pemerintah Desa Datar terus berkomitmen untuk meningkatkan kapasitas ekonomi kreatif warga. Salah satu langkah nyata yang diambil adalah dengan menyelenggarakan Pelatihan Digital Marketing bagi para pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) lokal.</p>
      
      <p>Di era digital ini, kemampuan untuk memasarkan produk secara online sangatlah krusial. Pelatihan ini dirancang untuk membantu warga desa agar produk unggulannya—seperti kerajinan tangan, keripik pisang, dan produk pertanian lainnya—bisa menjangkau pasar yang lebih luas.</p>
      
      <h3>Materi Pelatihan:</h3>
      <ul>
        <li>Fotografi Produk menggunakan Smartphone.</li>
        <li>Manajemen Media Sosial (Instagram & TikTok Bisnis).</li>
        <li>Cara berjualan di Marketplace (Shopee/Tokopedia).</li>
        <li>Copywriting sederhana untuk promosi.</li>
      </ul>

      <p>Pelatihan ini akan mendatangkan narasumber ahli dari praktisi digital marketing profesional. Peserta tidak dipungut biaya apapun (Gratis) dan akan mendapatkan sertifikat serta pendampingan pasca-pelatihan.</p>

      <h3>Persyaratan Pendaftaran:</h3>
      <ol>
        <li>Warga Desa Datar (dibuktikan dengan KTP).</li>
        <li>Memiliki usaha yang sudah berjalan minimal 6 bulan.</li>
        <li>Memiliki smartphone yang mendukung aplikasi media sosial.</li>
      </ol>

      <p>Pendaftaran dapat dilakukan melalui Portal Warga atau datang langsung ke kantor desa. Kuota hanya tersedia untuk 30 orang terpilih.</p>
    `,
    image: "/desa-datar-hero.png",
    tags: ["UMKM", "Ekonomi Kreatif", "Digital Marketing"],
    readTime: "4 menit"
  }
];
