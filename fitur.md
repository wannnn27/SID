# Portal Desa Datar - Dokumentasi Fitur & Sistem

Dokumentasi ini menjelaskan arsitektur, modul-modul utama, alur kerja (workflow), serta daftar fitur yang telah diimplementasikan maupun rencana pengembangan selanjutnya untuk **Portal Desa Datar**.

---

## 1. Arsitektur & Teknologi Utama
Portal Desa Datar dikembangkan menggunakan teknologi modern berbasis web dengan performa tinggi dan desain premium:
- **Framework:** Next.js 16+ (App Router)
- **Styling:** Tailwind CSS 4 & shadcn/ui
- **Database:** Local File-Based Database (`storage/app-db.json`) dengan manipulasi sinkron via `node:fs` (untuk keperluan demo/prototype).
- **Autentikasi:** Session Cookie (`desa_session`) dengan proteksi role-based (Warga dan Admin).

---

## 2. Modul Utama & Fitur yang Tersedia

### A. Portal Warga (`/portal`)
Portal bagi warga desa untuk mengajukan pelayanan surat administratif secara mandiri.
- [x] **Dashboard:** Menampilkan ringkasan status pengajuan terbaru, statistik, verifikator aktif, serta visualisasi timeline pengajuan.
- [x] **Katalog Layanan:** Memilih layanan (Surat Pengantar KTP, Surat Keterangan Domisili, SKU, SKTM) melalui form multi-step.
- [x] **Pengisian Keperluan & Unggah Dokumen:** Pengisian keperluan surat dengan validasi karakter, serta pengunggahan file lampiran (JPG, PNG, PDF) secara langsung ke API Server.
- [x] **Riwayat Pengajuan:** Melacak progres pengajuan secara real-time, melihat catatan/catatan tindak lanjut dari petugas, mengunduh laporan riwayat pengajuan, dan mengunduh berkas surat resmi berformat `.txt` jika status sudah **Selesai**.
- [x] **Manajemen Profil:** Menampilkan NIK, nama lengkap, kontak, dan alamat terdaftar milik warga.
- [x] **Pengaturan Notifikasi:** UI untuk preferensi notifikasi via WhatsApp/Email.

### B. Portal Admin / Operator (`/admin`)
Panel khusus petugas/operator desa untuk mengelola dan memverifikasi pengajuan warga.
- [x] **Dashboard Admin:** Menampilkan tiket prioritas (belum diproses), workload/beban kerja petugas operator (menggunakan algoritma pembagian otomatis), serta ringkasan permohonan masuk.
- [x] **Daftar Pengajuan:** Panel pencarian dan filter status untuk melacak semua surat warga.
- [x] **Halaman Verifikasi Detil (`/admin/pengajuan/[id]`):**
  - [x] Melihat dokumen lampiran yang diunggah warga secara langsung (tersedia tombol **Lihat File**).
  - [x] Mengubah status verifikasi per-dokumen secara independen (Valid, Perlu Cek, Kurang/Revisi).
  - [x] Menulis catatan internal / catatan revisi untuk warga.
  - [x] Memperbarui status keseluruhan surat (Diproses, Selesai, Ditolak).
  - [x] Penugasan dan pergantian operator verifikator.

### C. Portal Publik (Website Utama)
Halaman publik yang dapat diakses oleh siapa saja untuk informasi umum desa.
- [x] **Landing Page:** Hero section dengan visi-misi desa, jalan pintas layanan terpopuler, berita terbaru, dan kontak resmi.
- [x] **Profil Desa (`/profil`):** Sejarah desa, visi-misi lengkap, bagan organisasi pemerintahan, dan data aparatur desa.
- [x] **Katalog Layanan Publik (`/layanan` & `/layanan/[id]`):** Informasi prasyarat dokumen, prosedur alur, estimasi waktu pengerjaan sebelum warga melakukan login ke portal.
- [x] **Informasi & Berita (`/informasi` & `/informasi/[id]`):** Berita desa dengan kategori (Pengumuman, Kegiatan, Kesehatan, Pemberdayaan, dll.), navigasi tag, pembagian tautan (share) ke WhatsApp, serta fitur salin tautan artikel.
- [x] **Transparansi Anggaran (`/transparansi`):** Grafik realisasi anggaran pendapatan & belanja desa secara berkala serta publikasi laporan pertanggungjawaban.
- [x] **Kontak Kami (`/kontak`):** Form pengiriman pesan aspirasi warga ke kantor desa.

---

## 3. Rencana Pengembangan Selanjutnya (Roadmap)

### Fase 1: Keamanan & Migrasi Database
- [ ] **Migrasi Database Relasional:** Mengganti file JSON `storage/app-db.json` dengan database SQL seperti SQLite (menggunakan Prisma ORM) untuk meningkatkan integritas data dan konkurensi.
- [ ] **Sistem Autentikasi Nyata:** Mengganti autentikasi mock dengan sistem login hash password (menggunakan bcrypt) dan manajemen sesi yang lebih aman.
- [ ] **Validasi Berkas Lebih Ketat:** Menambahkan validasi *magic numbers* berkas pada API unggahan untuk mencegah serangan upload berkas berbahaya.

### Fase 2: Integrasi Notifikasi Aktif
- [ ] **Notifikasi WhatsApp/SMS:** Mengintegrasikan gateway notifikasi (misal: Twilio atau Fonnte) untuk mengirim status pengajuan surat secara otomatis ke nomor warga.
- [ ] **Sistem Email:** Integrasi Nodemailer untuk pengiriman konfirmasi pendaftaran akun atau pembaruan status dokumen.

### Fase 3: Tanda Tangan Digital & Dokumen Resmi
- [ ] **Tanda Tangan Elektronik (TTE):** Implementasi tanda tangan digital tersertifikasi untuk berkas surat (.pdf) yang diterbitkan secara resmi oleh Kepala Desa.
- [ ] **QR Code Verification:** Menambahkan QR Code di dalam surat cetak untuk memudahkan verifikasi keaslian surat oleh instansi luar.
