import Link from "next/link";
import { OfficialSeal } from "@/frontend/components/layout/OfficialSeal";
import { serviceHoursShort, villageIdentity } from "@/shared/data/village";

const quickLinks = [
  { name: "Beranda", href: "/" },
  { name: "Profil Desa", href: "/profil" },
  { name: "Portal Layanan", href: "/layanan" },
  { name: "Berita & Pengumuman", href: "/informasi" },
  { name: "Transparansi Anggaran", href: "/transparansi" },
  { name: "Kontak Desa", href: "/kontak" },
];

const socialLinks = [
  { name: "Facebook", href: "https://facebook.com/desadatar" },
  { name: "Instagram", href: "https://instagram.com/desadatar" },
  { name: "WhatsApp", href: villageIdentity.whatsappHref },
  { name: "YouTube", href: "https://youtube.com/@desadatar" },
];

export function Footer() {
  return (
    <footer className="bg-[#0D2E5A] text-white">
      <div className="container mx-auto px-4 sm:px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">

          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3 mb-5 group">
              <OfficialSeal size="md" className="bg-white text-primary ring-white/20" />
              <div>
                <span className="block font-heading font-bold text-lg text-white leading-tight">{villageIdentity.name}</span>
                <span className="block text-[10px] uppercase tracking-[0.15em] text-white/70 font-medium">{villageIdentity.area}</span>
              </div>
            </Link>
            <p className="text-sm text-white/75 leading-relaxed max-w-xs">
              Portal resmi {villageIdentity.governmentName}, {villageIdentity.district}, {villageIdentity.regency}, {villageIdentity.province}.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {socialLinks.map((s) => (
                <Link
                  key={s.name}
                  href={s.href}
                  className="rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold text-white/75 transition-all duration-200 hover:bg-white/15 hover:text-white"
                  aria-label={s.name}
                  target="_blank"
                  rel="noreferrer"
                >
                  {s.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 lg:col-start-6">
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white/70 mb-4">Tautan Cepat</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 transition-colors duration-200 hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white/70 mb-4">Kontak</h3>
            <ul className="space-y-4">
              <li>
                <p className="mb-1 text-xs font-bold text-white/50">Alamat</p>
                <Link href="/kontak" className="text-sm text-white/75 leading-relaxed hover:text-white transition-colors">
                  {villageIdentity.address}
                </Link>
              </li>
              <li>
                <p className="mb-1 text-xs font-bold text-white/50">Telepon</p>
                <a href={villageIdentity.officePhoneHref} className="text-sm text-white/75 hover:text-white transition-colors">{villageIdentity.officePhone}</a>
              </li>
              <li>
                <p className="mb-1 text-xs font-bold text-white/50">Email</p>
                <a href={villageIdentity.emailHref} className="text-sm text-white/75 hover:text-white transition-colors">{villageIdentity.email}</a>
              </li>
              <li>
                <p className="mb-1 text-xs font-bold text-white/50">Nomor Surat</p>
                <span className="text-sm text-white/75">{villageIdentity.letterNumber}</span>
              </li>
              <li>
                <p className="mb-1 text-xs font-bold text-white/50">Jam Layanan</p>
                <span className="text-sm text-white/75 leading-relaxed">Jam layanan: {serviceHoursShort}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/8">
        <div className="container mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/55">
            &copy; {new Date().getFullYear()} Pemerintah Desa Datar. Hak Cipta Dilindungi Undang-Undang.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privasi" className="text-xs text-white/55 hover:text-white/80 transition-colors">Kebijakan Privasi</Link>
            <Link href="/syarat" className="text-xs text-white/55 hover:text-white/80 transition-colors">Syarat & Ketentuan</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
