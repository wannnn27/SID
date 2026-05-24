import Link from "next/link";
import { ChevronRight, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Kebijakan Privasi | Desa Datar",
  description: "Kebijakan privasi Portal Resmi Pemerintah Desa Datar.",
};

export default function PrivasiPage() {
  return (
    <div className="bg-background">
      <section className="bg-[#0D2E5A] py-16 text-white">
        <div className="section-shell">
          <nav className="mb-8 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-sm text-white/80" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Beranda</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="font-semibold text-white">Kebijakan Privasi</span>
          </nav>
          <ShieldCheck className="h-10 w-10 text-accent" />
          <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight">Kebijakan Privasi</h1>
          <p className="mt-4 max-w-3xl text-white/75">Ringkasan pengelolaan data warga pada Portal Desa Datar.</p>
        </div>
      </section>
      <section className="section-shell py-14">
        <div className="max-w-3xl space-y-6 text-sm leading-7 text-slate-600">
          <p>Portal Desa Datar menggunakan data warga hanya untuk kebutuhan pelayanan administrasi, verifikasi pengajuan, komunikasi resmi, dan peningkatan kualitas layanan publik.</p>
          <p>Data yang dapat diproses meliputi identitas warga, kontak, alamat, dokumen persyaratan, riwayat pengajuan, catatan verifikasi, dan informasi teknis yang diperlukan untuk menjaga keamanan sesi.</p>
          <p>Data tidak dibagikan kepada pihak lain tanpa dasar hukum, kebutuhan pelayanan, atau persetujuan warga. Akses internal dibatasi kepada petugas yang berwenang sesuai tugas pelayanan desa.</p>
          <p>Warga dapat meminta perbaikan data, menanyakan penggunaan data, atau melaporkan dugaan penyalahgunaan melalui halaman kontak resmi Pemerintah Desa Datar.</p>
          <p>Dokumen yang diunggah warga digunakan untuk verifikasi pengajuan dan disimpan sepanjang diperlukan untuk arsip layanan, audit administrasi, dan kewajiban hukum yang berlaku.</p>
        </div>
      </section>
    </div>
  );
}
