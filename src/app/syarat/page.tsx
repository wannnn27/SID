import Link from "next/link";
import { ChevronRight, FileText } from "lucide-react";

export const metadata = {
  title: "Syarat & Ketentuan | Desa Datar",
  description: "Syarat penggunaan Portal Resmi Pemerintah Desa Datar.",
};

export default function SyaratPage() {
  return (
    <div className="bg-background">
      <section className="bg-[#0D2E5A] py-16 text-white">
        <div className="section-shell">
          <nav className="mb-8 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-sm text-white/80" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Beranda</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="font-semibold text-white">Syarat & Ketentuan</span>
          </nav>
          <FileText className="h-10 w-10 text-accent" />
          <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight">Syarat & Ketentuan</h1>
          <p className="mt-4 max-w-3xl text-white/75">Ketentuan dasar penggunaan layanan digital Desa Datar.</p>
        </div>
      </section>
      <section className="section-shell py-14">
        <div className="max-w-3xl space-y-6 text-sm leading-7 text-slate-600">
          <p>Warga bertanggung jawab mengisi data pengajuan dengan benar dan mengunggah dokumen yang sesuai dengan persyaratan layanan.</p>
          <p>Petugas desa berhak meminta verifikasi tambahan apabila data atau dokumen belum lengkap. Dokumen resmi tetap mengikuti prosedur penandatanganan dan pengesahan yang berlaku.</p>
          <p>Akun portal hanya boleh digunakan oleh pemilik data atau pihak yang diberi kuasa. Setiap aktivitas pengajuan, unggahan dokumen, dan perubahan status dapat dicatat sebagai riwayat layanan.</p>
          <p>Pengguna wajib menjaga kerahasiaan kata sandi dan segera menghubungi petugas desa jika menemukan akses yang tidak dikenal atau kesalahan data pada akun.</p>
          <p>Pemerintah Desa Datar dapat memperbarui ketentuan layanan digital untuk menyesuaikan perubahan proses administrasi, kebutuhan keamanan, dan peraturan yang berlaku.</p>
        </div>
      </section>
    </div>
  );
}
