"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  HelpCircle,
  Info,
  ShieldCheck,
} from "lucide-react";
import { services } from "@/shared/data/services";
import { Badge } from "@/frontend/components/ui/badge";
import { Button } from "@/frontend/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/frontend/components/ui/card";

export default function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const service = services.find((item) => item.id === id);

  if (!service) {
    notFound();
  }

  const Icon = service.icon;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <section className="border-b border-slate-200 bg-[#0D2E5A] py-14 text-white lg:py-20">
        <div className="section-shell">
          <nav className="mb-8 inline-flex max-w-full items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-sm text-white/75" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Beranda</Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <Link href="/layanan" className="hover:text-white">Layanan</Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <span className="truncate font-semibold text-white">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px] lg:items-end">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <div className={`flex h-14 w-14 items-center justify-center rounded-lg ${service.color}`}>
                  <Icon className="h-7 w-7" />
                </div>
                <Badge className="bg-white/10 text-white">{service.category}</Badge>
                {service.isOnline ? (
                  <Badge className="bg-green-500/15 text-green-200">Tersedia Online</Badge>
                ) : (
                  <Badge className="bg-amber-500/15 text-amber-200">Tatap Muka</Badge>
                )}
              </div>
              <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">{service.title}</h1>
              <p className="mt-5 max-w-3xl text-base leading-8 text-white/75">{service.description}</p>
            </div>

            <Card className="border-white/15 bg-white text-slate-900 shadow-lg">
              <CardContent className="p-5">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Estimasi Proses</p>
                    <p className="font-heading text-xl font-bold">{service.duration}</p>
                  </div>
                </div>
                <Link
                  href="/login"
                  className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-bold text-white transition hover:bg-primary-dark"
                >
                  Mulai Pengajuan
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-surface py-14 lg:py-20">
        <div className="section-shell grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <Card className="border-slate-200 bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 font-heading text-2xl font-bold text-slate-900">
                  <CheckCircle2 className="h-6 w-6 text-success" />
                  Persyaratan Dokumen
                </CardTitle>
                <CardDescription>Siapkan berkas berikut agar proses verifikasi berjalan lancar.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {service.requirements.map((req, index) => (
                  <div key={req} className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-sm font-bold text-primary shadow-sm">
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium leading-6 text-slate-700">{req}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 font-heading text-2xl font-bold text-slate-900">
                  <Info className="h-6 w-6 text-primary" />
                  Alur Pengajuan
                </CardTitle>
                <CardDescription>Ikuti langkah berikut sesuai kanal layanan yang tersedia.</CardDescription>
              </CardHeader>
              <CardContent>
                <ol className="space-y-4">
                  {service.procedures.map((step, index) => (
                    <li key={step} className="grid grid-cols-[36px_1fr] gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                        {index + 1}
                      </span>
                      <div className="rounded-lg border border-slate-200 bg-white p-4 text-sm font-medium leading-7 text-slate-700">
                        {step}
                      </div>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
            <Card className="border-slate-200 bg-white">
              <CardContent className="p-6">
                <ShieldCheck className="h-9 w-9 text-primary" />
                <h2 className="mt-4 font-heading text-xl font-bold text-slate-900">Proses Aman & Tercatat</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Setiap pengajuan online masuk ke Portal Warga dan dapat dipantau melalui menu riwayat.
                </p>
                <div className="mt-5 space-y-2 text-sm">
                  <div className="rounded-lg bg-slate-50 p-3 font-semibold text-slate-700">Estimasi: {service.duration}</div>
                  <div className="rounded-lg bg-slate-50 p-3 font-semibold text-slate-700">
                    Kanal: {service.isOnline ? "Online dan Balai Desa" : "Balai Desa"}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-[#0D2E5A] text-white">
              <CardContent className="p-6">
                <HelpCircle className="h-8 w-8 text-accent" />
                <h2 className="mt-4 font-heading text-xl font-bold">Butuh arahan?</h2>
                <p className="mt-2 text-sm leading-7 text-white/70">Hubungi petugas desa untuk memastikan kelengkapan dokumen Anda.</p>
                <Link
                  href="/kontak"
                  className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-primary transition hover:bg-slate-100"
                >
                  Hubungi Petugas
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="section-shell">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardContent className="grid grid-cols-1 gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
              <div>
                <h2 className="font-heading text-2xl font-bold text-slate-900">Siap mengajukan {service.title}?</h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Masuk ke Portal Warga untuk mengisi formulir, mengunggah dokumen, dan memantau status pengajuan.
                </p>
              </div>
              <Button render={<Link href="/login" />} nativeButton={false} className="h-12 rounded-lg bg-primary px-6 font-bold text-white hover:bg-primary-dark">
                Masuk Portal Warga
                <ArrowRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
