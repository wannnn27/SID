import { 
  FileText, 
  Users, 
  Home, 
  FileSignature, 
  Megaphone, 
  MapPin, 
  Stethoscope, 
  Building2 
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Category = "semua" | "kependudukan" | "perizinan" | "sosial";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  category: Category;
  duration: string;
  requirements: string[];
  isOnline: boolean;
  color: string;
  procedures: string[];
}

export const services: Service[] = [
  {
    id: "surat-pengantar-ktp",
    title: "Pengantar Pembuatan KTP",
    description: "Surat pengantar dari desa untuk permohonan KTP baru atau penggantian KTP yang hilang/rusak di Dinas Dukcapil.",
    icon: FileText,
    category: "kependudukan",
    duration: "1 Hari Kerja",
    requirements: ["Fotokopi KK", "Surat Keterangan Hilang (jika hilang)", "Pas Foto 3×4 (2 lembar)"],
    isOnline: true,
    color: "bg-blue-100 text-blue-600",
    procedures: [
      "Siapkan dokumen persyaratan (KK, KTP Lama/Surat Kehilangan).",
      "Login ke Portal Warga Desa Datar.",
      "Pilih layanan 'Surat Pengantar KTP' dan isi formulir.",
      "Unggah dokumen persyaratan yang diminta.",
      "Tunggu verifikasi admin desa.",
      "Surat selesai dan dapat diambil di Balai Desa atau diunduh jika tersedia."
    ]
  },
  {
    id: "surat-pengantar-kk",
    title: "Perubahan Kartu Keluarga",
    description: "Layanan pengurusan perubahan data atau penambahan anggota dalam Kartu Keluarga (KK).",
    icon: Users,
    category: "kependudukan",
    duration: "2 Hari Kerja",
    requirements: ["Formulir F-1.06 (perubahan data)", "KK lama", "Dokumen pendukung perubahan (Akta Lahir/Akta Nikah)"],
    isOnline: false,
    color: "bg-indigo-100 text-indigo-600",
    procedures: [
      "Siapkan berkas fisik pendukung perubahan data.",
      "Datang ke Balai Desa Datar pada jam operasional.",
      "Isi formulir F-1.06 yang disediakan petugas.",
      "Serahkan berkas ke petugas layanan.",
      "Petugas akan memproses dan memberikan tanda terima.",
      "Ambil KK baru sesuai jadwal yang ditentukan."
    ]
  },
  {
    id: "surat-pindah",
    title: "Surat Keterangan Pindah",
    description: "Surat keterangan pindah domisili untuk keperluan pencatatan administrasi kependudukan.",
    icon: Home,
    category: "kependudukan",
    duration: "1 Hari Kerja",
    requirements: ["KTP asli", "KK asli", "Surat Pengantar RT/RW"],
    isOnline: true,
    color: "bg-cyan-100 text-cyan-600",
    procedures: [
      "Pastikan sudah memiliki surat pengantar dari RT/RW setempat.",
      "Login ke Portal Warga Desa Datar.",
      "Pilih layanan 'Surat Keterangan Pindah'.",
      "Isi alamat tujuan pindah dengan lengkap.",
      "Unggah KTP, KK, dan Pengantar RT/RW.",
      "Tunggu proses verifikasi dan validasi."
    ]
  },
  {
    id: "sku",
    title: "Surat Keterangan Usaha (SKU)",
    description: "Surat keterangan yang menerangkan seseorang menjalankan usaha tertentu di Desa Datar. Diperlukan untuk pengajuan pinjaman bank atau program UMKM.",
    icon: FileSignature,
    category: "perizinan",
    duration: "1 Hari Kerja",
    requirements: ["KTP pemohon", "KK pemohon", "Surat pengantar RT/RW", "Foto usaha"],
    isOnline: true,
    color: "bg-amber-100 text-amber-600",
    procedures: [
      "Foto tempat usaha atau aktivitas usaha Anda.",
      "Minta surat pengantar dari RT/RW.",
      "Ajukan melalui Portal Warga.",
      "Isi detail usaha (Nama Usaha, Alamat, Jenis Usaha).",
      "Unggah foto persyaratan.",
      "Petugas mungkin akan melakukan survey lokasi jika diperlukan."
    ]
  },
  {
    id: "domisili",
    title: "Surat Keterangan Domisili",
    description: "Surat keterangan resmi yang menyatakan seseorang berdomisili di Desa Datar. Diperlukan untuk berbagai keperluan administratif.",
    icon: MapPin,
    category: "perizinan",
    duration: "1 Hari Kerja",
    requirements: ["KTP pemohon", "KK pemohon", "Surat pengantar RT/RW"],
    isOnline: true,
    color: "bg-green-100 text-green-600",
    procedures: [
      "Siapkan KTP dan KK.",
      "Login ke Portal Warga.",
      "Pilih layanan 'Domisili'.",
      "Isi data dan lampirkan persyaratan.",
      "Verifikasi berkas oleh admin.",
      "Selesai."
    ]
  },
  {
    id: "sktm",
    title: "Surat Keterangan Tidak Mampu (SKTM)",
    description: "Surat keterangan resmi untuk warga kurang mampu yang diperlukan untuk program bantuan sosial, beasiswa, atau keringanan biaya kesehatan.",
    icon: Stethoscope,
    category: "sosial",
    duration: "1 Hari Kerja",
    requirements: ["KTP pemohon", "KK pemohon", "Surat pengantar RT/RW", "Dokumen pendukung kondisi ekonomi"],
    isOnline: false,
    color: "bg-rose-100 text-rose-600",
    procedures: [
      "Minta surat pengantar dari RT/RW dengan keterangan keperluan SKTM.",
      "Datang ke Balai Desa dengan membawa dokumen fisik.",
      "Temui petugas pelayanan sosial.",
      "Petugas akan memverifikasi kondisi ekonomi berdasarkan data DTKS.",
      "Jika memenuhi syarat, SKTM akan diterbitkan."
    ]
  },
  {
    id: "pengantar-nikah",
    title: "Pengantar Nikah (N1-N4)",
    description: "Pembuatan surat keterangan untuk keperluan pernikahan di KUA, termasuk formulir N1, N2, N3, dan N4.",
    icon: Building2,
    category: "sosial",
    duration: "1 Hari Kerja",
    requirements: ["KTP calon mempelai", "KK calon mempelai", "Akta lahir kedua mempelai", "Pas foto 2×3 (4 lembar)"],
    isOnline: true,
    color: "bg-pink-100 text-pink-600",
    procedures: [
      "Siapkan dokumen pribadi lengkap kedua calon mempelai.",
      "Login ke Portal Warga.",
      "Pilih layanan 'Pengantar Nikah'.",
      "Isi formulir data pasangan.",
      "Unggah semua dokumen persyaratan.",
      "Konfirmasi ke Balai Desa untuk penandatanganan berkas fisik."
    ]
  },
  {
    id: "aduan",
    title: "Aduan Masyarakat",
    description: "Sampaikan laporan, keluhan, dan aspirasi langsung ke pemerintah desa melalui sistem aduan digital.",
    icon: Megaphone,
    category: "sosial",
    duration: "2 Hari Kerja",
    requirements: ["Foto Kejadian/Objek Aduan", "Lokasi Kejadian", "NIK (untuk verifikasi)"],
    isOnline: true,
    color: "bg-rose-100 text-rose-600",
    procedures: [
      "Foto atau dokumentasikan masalah yang ingin diadukan.",
      "Masuk ke Dashboard Portal Warga.",
      "Pilih menu 'Aduan Masyarakat'.",
      "Tuliskan detail laporan, lokasi, dan lampirkan foto pendukung.",
      "Kirim aduan Anda.",
      "Pantau perkembangan aduan Anda melalui dashboard (apakah sudah ditindaklanjuti atau selesai)."
    ]
  },
];
