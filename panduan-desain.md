# Portal Desa Datar - Panduan Desain & UI System

Panduan ini mendokumentasikan sistem desain, warna, tipografi, komponen UI, serta prinsip interaksi yang digunakan dalam **Portal Desa Datar** untuk menjamin konsistensi visual di seluruh modul website publik maupun portal internal warga/admin.

---

## 1. Filosofi & Karakter Visual
Portal Desa Datar mengusung tema **Modern e-Government** yang ramah pengguna, transparan, dan terlihat premium:
- **Clean & Trustworthy:** Layout bersih dengan banyak *whitespace* untuk meningkatkan readability dokumen administrasi.
- **Glassmorphism & Depth:** Menggunakan efek bayangan halus (*soft shadows*), *backdrop blur*, dan border tipis untuk memberikan efek kedalaman yang premium.
- **Harmonis & Fungsional:** Warna digunakan secara fungsional untuk mengindikasikan status (misalnya, merah untuk ditolak/error, hijau untuk selesai/valid, kuning untuk diproses).

---

## 2. Palet Warna (Color System)
Menggunakan variabel CSS yang didefinisikan secara global pada `src/app/globals.css`:

### A. Warna Utama (Brand Colors)
- **Primary Navy (`#0D2E5A`):** Digunakan untuk header utama, branding, landing page hero, memberikan kesan tepercaya dan profesional.
- **Accent Yellow (`#F5B92B` / HSL Tailored):** Digunakan untuk tombol utama, highlight notifikasi, dan aksen penting.

### B. Warna Semantik (Semantic Colors)
- **Success (Green):**
  - Text & Icon: `text-emerald-700` atau `text-success`
  - Background: `bg-emerald-50` atau `bg-green-50`
- **Warning/Pending (Amber):**
  - Text & Icon: `text-amber-700`
  - Background: `bg-amber-50` / `bg-amber-100`
- **Danger/Error (Rose):**
  - Text & Icon: `text-rose-700` atau `text-red-700`
  - Background: `bg-rose-50` atau `bg-red-50`

### C. Warna Netral (Neutral Colors)
- **Background Utama:** `bg-background` (Slate halus)
- **Card Background:** `bg-white` dengan border `border-slate-200`
- **Sisi Sidebar & Input:** `bg-slate-50` dengan border halus

---

## 3. Tipografi
Menggunakan kombinasi font Google Fonts yang diatur secara otomatis melalui Next.js font optimization di `src/app/layout.tsx`:
- **Heading Font:** **Plus Jakarta Sans** (sans-serif)
  - Digunakan untuk judul halaman, sub-header, dan komponen branding.
  - Memberikan kesan kasual namun berwibawa.
- **Body Font:** **Inter** (sans-serif)
  - Digunakan untuk teks deskripsi, dokumen, dan form.
  - Sangat ramah dibaca pada ukuran teks kecil (12px - 14px).
- **Monospace Font:** Untuk kode transaksi / ID Pengajuan (misal: `SRT-001`).

---

## 4. Komponen UI & Layout Patterns

### A. Kartu Informasi (Cards)
- Gunakan rounded corner `rounded-xl` (12px) atau `rounded-2xl` (16px) untuk komponen visual.
- Border menggunakan `border border-slate-200/80` yang tipis.
- Tambahkan efek transisi hover `transition-all duration-300 hover:shadow-md hover:border-primary/20` untuk interaksi yang lebih dinamis.

### B. Input Form
- Tinggi default input adalah `h-11` atau `h-12` agar nyaman disentuh pada layar sentuh ponsel.
- Gunakan rounded corner `rounded-xl`.
- Tambahkan ring fokus warna primary dengan opacity rendah saat aktif: `focus-visible:ring-primary/20`.

### C. Status Badge (Tanda Status)
- Gunakan teks berukuran kecil `text-xs` dengan ketebalan `font-bold` atau `font-semibold`.
- Padding standar: `px-3 py-1 rounded-lg`.
- Selalu dampingi status badge dengan ikon representatif (misalnya ikon `Clock` untuk diproses, `CheckCircle` untuk sukses).

---

## 5. Micro-Animations & Responsiveness
- **Animasi Transisi:** Gunakan kelas Tailwind `animate-in fade-in duration-300` saat merender halaman portal baru atau membuka modal detail pengajuan.
- **Responsive Web Design:**
  - Layout mobile menggunakan single-column dengan navigasi bawah atau burger menu.
  - Layout desktop menggunakan sidebar statis (`lg:block`) atau header navigasi megamenu.
  - Gunakan rasio aspek media responsif seperti `aspect-video` atau `aspect-[16/9]`.
