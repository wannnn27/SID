"use client";

import Image from "next/image";
import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Calendar,
  ChevronRight,
  Clock,
  Link2,
  MessageCircle,
  Share2,
} from "lucide-react";
import { newsData } from "@/shared/data/news";
import { Badge } from "@/frontend/components/ui/badge";
import { Button } from "@/frontend/components/ui/button";
import { Avatar, AvatarFallback } from "@/frontend/components/ui/avatar";

export default function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [shareMessage, setShareMessage] = useState("");
  const news = newsData.find((item) => item.id === id);

  if (!news) {
    notFound();
  }

  const articleUrl = `https://datar.desa.id/informasi/${news.id}`;
  const recommendations = newsData.filter((item) => item.id !== id).slice(0, 3);

  const copyLink = async () => {
    await navigator.clipboard.writeText(articleUrl);
    setShareMessage("Tautan artikel berhasil disalin.");
    window.setTimeout(() => setShareMessage(""), 2500);
  };

  const shareArticle = async () => {
    if (navigator.share) {
      await navigator.share({ title: news.title, text: news.summary, url: articleUrl });
      return;
    }
    await copyLink();
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <div className="border-b border-slate-100 bg-slate-50">
        <div className="section-shell py-4">
          <nav className="flex items-center gap-2 text-sm text-slate-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary">Beranda</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/informasi" className="hover:text-primary">Informasi</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="truncate font-medium text-slate-900">{news.title}</span>
          </nav>
        </div>
      </div>

      <article className="py-12 lg:py-16">
        <div className="section-shell">
          <div className="mx-auto max-w-4xl">
            <div className="space-y-6">
              <Badge className="bg-primary/10 px-3 py-1 text-primary">{news.category}</Badge>
              <h1 className="font-heading text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">
                {news.title}
              </h1>

              <div className="flex flex-col justify-between gap-5 border-y border-slate-100 py-5 md:flex-row md:items-center">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>{news.author[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{news.author}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {news.date}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {news.readTime}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`${news.title} - ${articleUrl}`)}`}
                    aria-label="Bagikan artikel melalui WhatsApp"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-600"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </a>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 rounded-lg"
                    onClick={copyLink}
                    aria-label="Salin tautan artikel"
                  >
                    <Link2 className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 rounded-lg"
                    onClick={shareArticle}
                    aria-label="Bagikan artikel"
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              {shareMessage && <p className="text-sm font-semibold text-success" aria-live="polite">{shareMessage}</p>}
            </div>

            <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-lg border border-slate-200 shadow-sm">
              <Image
                src={news.image}
                alt={news.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>

            <div
              className="mt-10 max-w-none text-base leading-8 text-slate-700 [&_h3]:mt-8 [&_h3]:font-heading [&_h3]:text-2xl [&_h3]:font-bold [&_h3]:text-slate-900 [&_li]:my-2 [&_ol]:ml-6 [&_ol]:list-decimal [&_p]:my-5 [&_strong]:text-slate-900 [&_ul]:ml-6 [&_ul]:list-disc"
              dangerouslySetInnerHTML={{ __html: news.content }}
            />

            <div className="mt-12 border-t border-slate-100 pt-6">
              <div className="flex flex-wrap gap-2">
                {news.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/informasi?tag=${encodeURIComponent(tag)}`}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-500 transition hover:border-primary/30 hover:text-primary"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-14 flex flex-col items-center gap-6 rounded-lg border border-slate-200 bg-slate-50 p-6 text-center md:flex-row md:text-left">
              <Avatar className="h-20 w-20">
                <AvatarFallback>{news.author[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="font-heading text-xl font-bold text-slate-900">Ditulis oleh {news.author}</h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Informasi ini diterbitkan oleh kanal resmi Pemerintah Desa Datar untuk memastikan warga menerima kabar yang akurat.
                </p>
              </div>
              <Button render={<Link href="/informasi" />} nativeButton={false} variant="outline" className="rounded-lg font-bold">
                Semua Artikel
              </Button>
            </div>
          </div>
        </div>
      </article>

      <section className="border-t border-slate-200 bg-surface py-16">
        <div className="section-shell">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8 flex items-center justify-between gap-4">
              <h2 className="font-heading text-2xl font-bold text-slate-900">Berita Lainnya</h2>
              <Link href="/informasi" className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:text-primary-dark">
                Lihat Semua <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {recommendations.map((item) => (
                <Link key={item.id} href={`/informasi/${item.id}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <Badge className="mt-4 bg-slate-100 text-slate-600">{item.category}</Badge>
                  <h3 className="mt-2 line-clamp-2 font-heading font-bold leading-snug text-slate-900 group-hover:text-primary">{item.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
