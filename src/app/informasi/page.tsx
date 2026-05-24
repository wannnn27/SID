"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  ChevronRightIcon,
  Clock,
  Search,
  Tag,
  TrendingUp,
} from "lucide-react";
import { Badge } from "@/frontend/components/ui/badge";
import { Button } from "@/frontend/components/ui/button";
import { Card, CardContent } from "@/frontend/components/ui/card";
import { Input } from "@/frontend/components/ui/input";
import { newsData as allNews } from "@/shared/data/news";
import { villageIdentity } from "@/shared/data/village";

const categories = [
  { id: "Semua", label: "Semua", color: "bg-slate-100 text-slate-700" },
  { id: "Pengumuman", label: "Pengumuman", color: "bg-red-50 text-red-700" },
  { id: "Kegiatan", label: "Kegiatan", color: "bg-green-50 text-green-700" },
  { id: "Pemberdayaan", label: "Pemberdayaan", color: "bg-amber-50 text-amber-700" },
  { id: "Kesehatan", label: "Kesehatan", color: "bg-blue-50 text-blue-700" },
  { id: "Pendidikan", label: "Pendidikan", color: "bg-indigo-50 text-indigo-700" },
];

const pageSize = 6;

function getCategoryStyle(cat: string) {
  return categories.find((category) => category.id === cat)?.color ?? "bg-slate-100 text-slate-600";
}

export default function InformasiPage() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() => {
    return allNews.filter((item) => {
      const query = searchQuery.trim().toLowerCase();
      const matchCat = activeCategory === "Semua" || item.category === activeCategory;
      const matchSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.tags.some((tag) => tag.toLowerCase().includes(query));
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visibleNews = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const featured = allNews.slice(0, 3);
  const notificationHref = `${villageIdentity.whatsappHref}?text=${encodeURIComponent("Saya ingin mendaftar notifikasi pengumuman Desa Datar")}`;

  const updateCategory = (category: string) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const updateSearch = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <section className="border-b border-slate-200 bg-[#0D2E5A] py-16 text-white lg:py-24">
        <div className="section-shell">
          <nav className="mb-8 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-sm text-white/80" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Beranda</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="font-semibold text-white">Informasi & Berita</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_420px] lg:items-end">
            <div>
              <Badge className="mb-5 border-white/20 bg-white/10 text-white">Kanal Informasi Resmi</Badge>
              <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">Berita, pengumuman, dan kegiatan desa</h1>
              <p className="mt-5 max-w-3xl text-base leading-8 text-white/75 md:text-lg">
                Ikuti perkembangan Desa Datar dari sumber resmi pemerintah desa.
              </p>
            </div>

            <form className="rounded-lg border border-white/15 bg-white p-3 shadow-lg" onSubmit={(event) => event.preventDefault()}>
              <label htmlFor="news-search" className="sr-only">Cari berita desa</label>
              <div className="flex items-center gap-2">
                <Search className="ml-2 h-5 w-5 shrink-0 text-slate-400" />
                <Input
                  id="news-search"
                  type="search"
                  placeholder="Cari berita atau tag..."
                  className="h-11 border-0 text-slate-900 focus-visible:ring-0"
                  value={searchQuery}
                  onChange={(event) => updateSearch(event.target.value)}
                />
                <Button type="submit" className="h-11 rounded-lg bg-primary px-5 font-bold text-white hover:bg-primary-dark">
                  Cari
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {activeCategory === "Semua" && !searchQuery && (
        <section className="border-b border-slate-200 bg-white py-16">
          <div className="section-shell">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <p className="section-label">Sorotan</p>
                <h2 className="font-heading text-2xl font-bold text-slate-900">Berita Utama</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <Link href={`/informasi/${featured[0].id}`} className="group block">
                <Card className="h-full overflow-hidden border-slate-200 card-hover">
                  <div className="relative aspect-[16/9] lg:aspect-[16/11]">
                    <Image
                      src={featured[0].image}
                      alt={featured[0].title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                      <Badge className={`mb-3 border-0 ${getCategoryStyle(featured[0].category)}`}>{featured[0].category}</Badge>
                      <h3 className="font-heading text-xl font-bold leading-snug text-white md:text-2xl">{featured[0].title}</h3>
                      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-white/75">
                        <span>{featured[0].date}</span>
                        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {featured[0].readTime}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>

              <div className="grid grid-cols-1 gap-5">
                {featured.slice(1).map((item) => (
                  <Link key={item.id} href={`/informasi/${item.id}`} className="group block">
                    <Card className="overflow-hidden border-slate-200 bg-white card-hover">
                      <div className="grid grid-cols-[120px_1fr] sm:grid-cols-[180px_1fr]">
                        <div className="relative min-h-36">
                          <Image src={item.image} alt={item.title} fill sizes="180px" className="object-cover transition duration-500 group-hover:scale-105" />
                        </div>
                        <CardContent className="p-4">
                          <Badge className={`mb-3 border-0 ${getCategoryStyle(item.category)}`}>{item.category}</Badge>
                          <h3 className="line-clamp-2 font-heading font-bold leading-snug text-slate-900 group-hover:text-primary">{item.title}</h3>
                          <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{item.summary}</p>
                          <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                            <Clock className="h-3.5 w-3.5" />
                            {item.readTime}
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="sticky top-16 z-30 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur lg:top-[109px]">
        <div className="section-shell">
          <div className="flex items-center gap-2 overflow-x-auto py-4 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => updateCategory(cat.id)}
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
            <div className="flex items-center gap-3">
              <Tag className="h-5 w-5 text-primary" />
              <p className="font-semibold text-slate-700">
                <span className="font-bold text-primary">{filtered.length}</span> artikel ditemukan
              </p>
            </div>
            {(searchQuery || activeCategory !== "Semua") && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  updateCategory("Semua");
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
              <h2 className="mt-4 font-heading text-xl font-bold text-slate-800">Berita tidak ditemukan</h2>
              <p className="mt-2 text-sm text-slate-500">Coba kata kunci lain atau pilih kategori yang berbeda.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {visibleNews.map((item) => (
                  <Link key={item.id} href={`/informasi/${item.id}`} className="group block">
                    <Card className="h-full overflow-hidden border-slate-200 bg-white card-hover">
                      <div className="relative aspect-video">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                        <div className="absolute left-3 top-3">
                          <Badge className={`border-0 ${getCategoryStyle(item.category)}`}>{item.category}</Badge>
                        </div>
                      </div>
                      <CardContent className="flex flex-1 flex-col p-5">
                        <h3 className="line-clamp-2 font-heading font-bold leading-snug text-slate-900 group-hover:text-primary">
                          {item.title}
                        </h3>
                        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">{item.summary}</p>
                        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                          <span className="flex items-center gap-2 text-xs text-slate-500">
                            <Clock className="h-3.5 w-3.5" />
                            {item.readTime}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-primary">
                            Baca <ChevronRightIcon className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>

              <div className="mt-12 flex items-center justify-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-lg"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                  <Button
                    key={page}
                    variant={page === currentPage ? "default" : "outline"}
                    size="sm"
                    className={`h-9 w-9 rounded-lg p-0 font-bold ${page === currentPage ? "bg-primary text-white" : ""}`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-lg"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                >
                  <ChevronRightIcon className="h-4 w-4" />
                </Button>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="bg-[#0D2E5A] py-16 text-white">
        <div className="section-shell">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-white/10">
              <Bell className="h-6 w-6 text-accent" />
            </div>
            <h2 className="font-heading text-3xl font-bold">Jangan lewatkan informasi penting</h2>
            <p className="mt-3 text-sm leading-7 text-white/70 md:text-base">
              Daftarkan nomor WhatsApp Anda melalui Balai Desa untuk menerima pengumuman resmi.
            </p>
            <a
              href={notificationHref}
              className="mt-7 inline-flex h-12 items-center justify-center rounded-lg bg-accent px-6 text-sm font-bold text-[#0D2E5A] transition hover:bg-[#e0ae25]"
            >
              Hubungi Balai Desa
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
