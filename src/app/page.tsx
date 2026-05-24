import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building,
  CalendarDays,
  ChevronRight,
  Clock,
  FileSignature,
  Landmark,
  Mail,
  Map,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/frontend/components/ui/card";
import { OfficialSeal } from "@/frontend/components/layout/OfficialSeal";
import { newsData as news } from "@/shared/data/news";
import { serviceHoursShort, villageIdentity } from "@/shared/data/village";

const services = [
  {
    title: "Surat Pengantar",
    description: "Pengantar KTP, KK, pindah domisili, dan kebutuhan administrasi warga.",
    icon: Mail,
    href: "/layanan/surat-pengantar-ktp",
    color: "bg-blue-50 text-blue-700",
  },
  {
    title: "Kependudukan",
    description: "Informasi persyaratan dan alur layanan administrasi kependudukan.",
    icon: Users,
    href: "/layanan/surat-pindah",
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "Keterangan Usaha",
    description: "SKU dan dokumen pendukung untuk UMKM, izin usaha, dan permodalan.",
    icon: FileSignature,
    href: "/layanan/sku",
    color: "bg-amber-50 text-amber-700",
  },
  {
    title: "Aduan Masyarakat",
    description: "Sampaikan laporan, keluhan, dan aspirasi dengan alur tindak lanjut jelas.",
    icon: MessageCircle,
    href: "/layanan/aduan",
    color: "bg-rose-50 text-rose-700",
  },
];

const recentNews = news.slice(0, 3);

const heroQuickLinks = [
  {
    title: "Ajukan Surat",
    description: "Mulai dari katalog layanan warga",
    href: "/layanan",
    icon: FileSignature,
  },
  {
    title: "Portal Warga",
    description: "Masuk untuk pantau permohonan",
    href: "/login",
    icon: ShieldCheck,
  },
  {
    title: "Kontak Petugas",
    description: "Temukan jam layanan dan kanal resmi",
    href: "/kontak",
    icon: MessageCircle,
  },
];

const stats = [
  { label: "Penduduk", value: "3.450", icon: Users },
  { label: "Luas Wilayah", value: "1.250 Ha", icon: Map },
  { label: "Dusun", value: "4", icon: Building },
  { label: "Realisasi APBDes", value: "85%", icon: Landmark },
];

const agenda = [
  { date: "18 Mei", title: "Penyaluran BLT Dana Desa Tahap 3", place: "Aula Balai Desa" },
  { date: "19 Mei", title: "Kerja Bakti Saluran Air RW 03", place: "Pos Ronda RW 03" },
  { date: "22 Mei", title: "Musyawarah Rencana Pembangunan Dusun", place: "Balai Dusun Tanetang" },
];

const gallery = [
  {
    src: "/desa-datar-hero.png",
    alt: "Pemandangan persawahan desa yang hijau",
  },
  {
    src: "/desa-datar-hero.png",
    alt: "Lingkungan balai desa dan jalan desa",
  },
  {
    src: "/desa-datar-hero.png",
    alt: "Pemandangan desa dengan sawah dan pepohonan",
  },
];

const categoryColors: Record<string, string> = {
  Pengumuman: "bg-red-50 text-red-700",
  Kegiatan: "bg-green-50 text-green-700",
  Pemberdayaan: "bg-amber-50 text-amber-700",
  Kesehatan: "bg-blue-50 text-blue-700",
  Pendidikan: "bg-indigo-50 text-indigo-700",
};

export default function Home() {
  const whatsappHref = `${villageIdentity.whatsappHref}?text=${encodeURIComponent("Saya membutuhkan bantuan layanan Pemerintah Desa Datar")}`;

  return (
    <div className="flex flex-col overflow-hidden">
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/desa-datar-hero.png"
            alt="Pemandangan Desa Datar"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#092414]/95 via-[#173f32]/80 to-[#1A4B8C]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/20" />
        </div>

        <div className="section-shell relative flex min-h-[calc(78svh-4rem)] flex-col justify-center py-10 sm:py-12 lg:min-h-[calc(82svh-4rem)] lg:py-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center">
            <div className="max-w-4xl">
              <div className="mb-6 flex items-center gap-4">
                <OfficialSeal size="lg" className="ring-white/25" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-200">
                    {villageIdentity.district}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white/75">
                    {villageIdentity.regency}, {villageIdentity.province}
                  </p>
                </div>
              </div>

              <h1 className="font-heading text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-7xl">
                {villageIdentity.name}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/85 md:text-lg">
                Pusat informasi, pengajuan surat, agenda kegiatan, dan kanal layanan resmi yang menghubungkan warga dengan Pemerintah Desa Datar secara lebih dekat.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/layanan"
                  className="group focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-accent px-6 text-sm font-bold text-primary-dark shadow-lg shadow-black/20 transition hover:bg-[#e2b332]"
                >
                  Mulai Layanan
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/informasi"
                  className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
                >
                  Baca Informasi Desa
                </Link>
              </div>
            </div>

            <div className="border-y border-white/20 bg-slate-950/25 py-4 backdrop-blur-md lg:border lg:p-5">
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-200">Layanan Hari Ini</p>
                  <p className="mt-2 text-sm leading-6 text-white/80">{serviceHoursShort}</p>
                </div>
                <Clock className="h-5 w-5 shrink-0 text-amber-200" />
              </div>

              <div className="grid gap-2">
                {heroQuickLinks.map((item) => (
                  <Link
                    href={item.href}
                    key={item.title}
                    className="group grid grid-cols-[40px_1fr_18px] items-center gap-3 rounded-lg border border-white/15 bg-white/10 p-3 text-left transition hover:border-amber-200/60 hover:bg-white/15"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-primary">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-white">{item.title}</span>
                      <span className="mt-0.5 block text-xs leading-5 text-white/70">{item.description}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-white/60 transition group-hover:translate-x-1 group-hover:text-amber-200" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-3 border-t border-white/20 pt-5 sm:grid-cols-3">
            {[
              { icon: BadgeCheck, label: "Dokumen resmi", value: villageIdentity.letterNumber },
              { icon: MapPin, label: "Wilayah layanan", value: villageIdentity.area },
              { icon: ShieldCheck, label: "Kanal pemerintah", value: "Informasi terverifikasi desa" },
            ].map((item) => (
              <div key={item.label} className="flex min-w-0 items-start gap-3">
                <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/60">{item.label}</p>
                  <p className="mt-1 truncate text-sm font-semibold text-white/90">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-6">
        <div className="section-shell grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-heading text-xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-surface py-16 lg:py-20">
        <div className="section-shell">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="section-label">Akses Cepat</p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-900">Layanan Warga</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
                Pilih layanan yang dibutuhkan, baca persyaratan, lalu lanjutkan ke Portal Warga untuk pengajuan.
              </p>
            </div>
            <Link href="/layanan" className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-primary-dark">
              Semua Layanan <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Link href={service.href} key={service.title} className="group block">
                <Card className="h-full border-slate-200 bg-white card-hover">
                  <CardHeader>
                    <div className={`mb-3 flex h-11 w-11 items-center justify-center rounded-lg ${service.color}`}>
                      <service.icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-base font-bold text-slate-900 group-hover:text-primary">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="leading-6">{service.description}</CardDescription>
                    <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-primary">
                      Buka layanan <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="section-shell">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="section-label">Kabar Desa</p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-900">Berita & Pengumuman</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
                Informasi terbaru dari Pemerintah Desa Datar untuk kegiatan, bantuan, dan agenda warga.
              </p>
            </div>
            <Link href="/informasi" className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-primary-dark">
              Semua Informasi <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {recentNews.map((item) => (
              <Link href={`/informasi/${item.id}`} key={item.id} className="group block">
                <Card className="h-full border-slate-200 bg-white card-hover">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <CardContent className="flex flex-1 flex-col p-5">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${categoryColors[item.category] ?? "bg-slate-100 text-slate-600"}`}>
                        {item.category}
                      </span>
                      <span className="text-xs text-slate-500">{item.date}</span>
                    </div>
                    <h3 className="font-heading text-base font-bold leading-snug text-slate-900 group-hover:text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{item.summary}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-16 lg:py-20">
        <div className="section-shell grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <p className="section-label">Agenda</p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-900">Kegiatan Terdekat</h2>
            <div className="mt-8 space-y-3">
              {agenda.map((item) => (
                <div key={item.title} className="grid grid-cols-[84px_1fr] gap-4 rounded-lg border border-slate-200 bg-white p-4">
                  <div className="rounded-lg bg-primary/10 p-3 text-center text-primary">
                    <CalendarDays className="mx-auto h-5 w-5" />
                    <p className="mt-1 text-sm font-bold">{item.date}</p>
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                      <MapPin className="h-4 w-4 text-primary" />
                      {item.place}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="section-label">Galeri</p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-900">Ruang Hidup Desa</h2>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {gallery.map((item, index) => (
                <div key={item.alt} className={`relative overflow-hidden rounded-lg ${index === 0 ? "col-span-2 aspect-[16/7]" : "aspect-[4/3]"}`}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    loading="eager"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="section-shell grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="section-label">Kontak Pelayanan</p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-900">Butuh bantuan petugas desa?</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
              Datang ke Balai Desa pada jam layanan, hubungi nomor resmi, atau kirim pertanyaan melalui halaman kontak.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <Link href="/kontak" className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-bold text-white transition hover:bg-primary-dark">
              Hubungi Desa
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={whatsappHref} className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 px-6 text-sm font-bold text-slate-700 transition hover:bg-slate-50">
              WhatsApp Petugas
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
