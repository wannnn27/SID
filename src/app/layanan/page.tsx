"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Mail,
  Phone,
  Search,
} from "lucide-react";
import { Badge } from "@/frontend/components/ui/badge";
import { Button } from "@/frontend/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/frontend/components/ui/card";
import { Input } from "@/frontend/components/ui/input";
import { services, type Category } from "@/shared/data/services";
import { serviceHours, villageIdentity } from "@/shared/data/village";

const categories: { id: Category; label: string }[] = [
  { id: "semua", label: "Semua Layanan" },
  { id: "kependudukan", label: "Kependudukan" },
  { id: "perizinan", label: "Perizinan & Usaha" },
  { id: "sosial", label: "Sosial & Umum" },
];

const popularSearches = ["KTP", "Surat Pindah", "SKU", "SKTM", "Pengantar Nikah"];

export default function LayananPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("semua");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return services.filter((service) => {
      const query = searchQuery.trim().toLowerCase();
      const matchCat = activeCategory === "semua" || service.category === activeCategory;
      const matchSearch =
        !query ||
        service.title.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query) ||
        service.requirements.some((req) => req.toLowerCase().includes(query));
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <section className="border-b border-slate-200 bg-[#0D2E5A] py-16 text-white lg:py-24">
        <div className="section-shell">
          <nav className="mb-8 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-sm text-white/80" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Beranda</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="font-semibold text-white">Layanan Warga</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_420px] lg:items-end">
            <div>
              <Badge className="mb-5 border-white/20 bg-white/10 text-white">Layanan Administrasi Desa</Badge>
              <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">Temukan layanan yang Anda butuhkan</h1>
              <p className="mt-5 max-w-3xl text-base leading-8 text-white/75 md:text-lg">
                Cari informasi persyaratan, estimasi waktu, dan alur pengajuan sebelum datang ke Balai Desa atau masuk ke Portal Warga.
              </p>
            </div>

            <form
              className="rounded-lg border border-white/15 bg-white p-3 shadow-lg"
              onSubmit={(event) => event.preventDefault()}
            >
              <label htmlFor="service-search" className="sr-only">Cari layanan desa</label>
              <div className="flex items-center gap-2">
                <Search className="ml-2 h-5 w-5 shrink-0 text-slate-400" />
                <Input
                  id="service-search"
                  type="search"
                  placeholder="Cari: KTP, SKU, pindah..."
                  className="h-11 border-0 text-slate-900 focus-visible:ring-0"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
                <Button type="submit" className="h-11 rounded-lg bg-primary px-5 font-bold text-white hover:bg-primary-dark">
                  Cari
                </Button>
              </div>
            </form>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-white/60">Pencarian populer:</span>
            {popularSearches.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSearchQuery(tag)}
                className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/15"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="sticky top-16 z-30 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur lg:top-[109px]">
        <div className="section-shell">
          <div className="flex items-center gap-2 overflow-x-auto py-4 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 rounded-lg px-4 py-2 text-sm font-bold transition ${
                  activeCategory === cat.id
                    ? "bg-primary text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
                aria-pressed={activeCategory === cat.id}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-14 lg:py-20">
        <div className="section-shell">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-sm font-medium text-slate-600">
              Menampilkan <span className="font-bold text-slate-900">{filtered.length}</span> layanan
              {searchQuery && (
                <span> untuk <span className="font-bold text-primary">&quot;{searchQuery}&quot;</span></span>
              )}
            </p>
            {(searchQuery || activeCategory !== "semua") && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("semua");
                }}
                className="text-left text-sm font-bold text-primary hover:text-primary-dark"
              >
                Reset filter
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-white py-20 text-center">
              <Search className="mx-auto h-10 w-10 text-slate-300" />
              <h2 className="mt-4 font-heading text-xl font-bold text-slate-800">Layanan tidak ditemukan</h2>
              <p className="mt-2 text-sm text-slate-500">Coba kata kunci lain atau pilih kategori yang berbeda.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((service) => (
                <Card key={service.id} className="group border-slate-200 bg-white card-hover">
                  <CardHeader>
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${service.color}`}>
                        <service.icon className="h-5 w-5" />
                      </div>
                      {service.isOnline ? (
                        <Badge className="bg-green-50 text-green-700">Online</Badge>
                      ) : (
                        <Badge variant="secondary" className="bg-slate-100 text-slate-600">Tatap Muka</Badge>
                      )}
                    </div>
                    <CardTitle className="font-bold text-slate-900 group-hover:text-primary">{service.title}</CardTitle>
                    <CardDescription className="line-clamp-2 leading-6">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col gap-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Clock className="h-4 w-4 text-primary" />
                      Estimasi selesai: <strong className="text-slate-800">{service.duration}</strong>
                    </div>
                    <div>
                      <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">Dokumen yang diperlukan</p>
                      <ul className="space-y-1.5">
                        {service.requirements.slice(0, 3).map((req) => (
                          <li key={req} className="flex items-start gap-2 text-sm text-slate-600">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      href={`/layanan/${service.id}`}
                      className="mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-bold text-white transition hover:bg-primary-dark"
                    >
                      Detail & Pengajuan
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-16">
        <div className="section-shell grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="border-slate-200 bg-white">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="font-bold text-slate-900">Jam Operasional</CardTitle>
                  <CardDescription>Pelayanan tatap muka di {villageIdentity.name}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="divide-y divide-slate-100">
                {serviceHours.map((item) => (
                  <li key={item.day} className="flex items-center justify-between gap-4 py-3">
                    <span className="font-semibold text-slate-700">{item.day}</span>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${item.time === "Tutup" ? "bg-red-50 text-red-700" : "bg-green-50 text-green-700"}`}>
                      {item.time}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-slate-500">Jam layanan dapat berubah pada hari libur nasional.</p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-[#0D2E5A] text-white">
            <CardContent className="p-6 md:p-8">
              <h2 className="font-heading text-2xl font-bold">Butuh Bantuan?</h2>
              <p className="mt-3 text-sm leading-7 text-white/70">
                Petugas desa siap membantu menjelaskan persyaratan, alur, dan status pengajuan layanan.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a href={villageIdentity.officePhoneHref} className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-primary transition hover:bg-slate-100">
                  <Phone className="h-4 w-4" />
                  Telepon Desa
                </a>
                <a href={villageIdentity.emailHref} className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/20 px-4 text-sm font-bold text-white transition hover:bg-white/10">
                  <Mail className="h-4 w-4" />
                  Kirim Email
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
