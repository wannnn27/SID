"use client";

import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Bell,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileText,
  MessageSquare,
  Plus,
  ShieldCheck,
  UserCheck,
  XCircle,
} from "lucide-react";
import { Badge } from "@/frontend/components/ui/badge";
import { Button } from "@/frontend/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/frontend/components/ui/card";
import { OfficialSeal } from "@/frontend/components/layout/OfficialSeal";
import { applicationHistory, portalOfficers, serviceTimeline, type ApplicationStatus } from "@/shared/data/portal";
import { serviceHoursShort, villageIdentity } from "@/shared/data/village";

const statusStyle: Record<ApplicationStatus, { icon: typeof CheckCircle2; label: string; tone: string; text: string }> = {
  Selesai: {
    icon: CheckCircle2,
    label: "Selesai",
    tone: "bg-emerald-50 text-emerald-700 border-emerald-200",
    text: "Dokumen selesai",
  },
  Diproses: {
    icon: Clock,
    label: "Diproses",
    tone: "bg-amber-50 text-amber-700 border-amber-200",
    text: "Sedang diverifikasi",
  },
  Ditolak: {
    icon: XCircle,
    label: "Perlu Perbaikan",
    tone: "bg-rose-50 text-rose-700 border-rose-200",
    text: "Butuh kelengkapan",
  },
};

const activeApplication = applicationHistory.find((item) => item.status === "Diproses") ?? applicationHistory[0];
const recentApplications = applicationHistory.slice(0, 4);
const completedCount = applicationHistory.filter((item) => item.status === "Selesai").length;
const processCount = applicationHistory.filter((item) => item.status === "Diproses").length;
const rejectedCount = applicationHistory.filter((item) => item.status === "Ditolak").length;

const stats = [
  {
    label: "Total Pengajuan",
    value: String(applicationHistory.length),
    desc: "Semua tiket layanan Anda",
    icon: FileText,
    tone: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    label: "Sedang Diproses",
    value: String(processCount),
    desc: "Menunggu verifikasi petugas",
    icon: Clock,
    tone: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    label: "Selesai",
    value: String(completedCount),
    desc: "Dokumen siap digunakan",
    icon: CheckCircle2,
    tone: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    label: "Perlu Perbaikan",
    value: String(rejectedCount),
    desc: "Lengkapi berkas pendukung",
    icon: AlertCircle,
    tone: "bg-rose-50 text-rose-700 border-rose-200",
  },
];

const announcements = [
  { title: "Pembayaran PBB Tahun 2026", date: "2 jam yang lalu", type: "Keuangan" },
  { title: "Jadwal Fogging Dusun Tanetang", date: "5 jam yang lalu", type: "Kesehatan" },
  { title: "Bantuan Pupuk Subsidi Tahap 2", date: "1 hari yang lalu", type: "Pertanian" },
];

function downloadHref(label: string) {
  return `data:text/plain;charset=utf-8,${encodeURIComponent(`Dokumen ${label}\n\nPortal Warga Desa Datar\nGunakan dokumen resmi bertanda tangan dari Balai Desa untuk keperluan administrasi.`)}`;
}

function fileName(label: string) {
  return `${label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}.txt`;
}

export default function PortalDashboard() {
  const currentStepIndex = Math.min(
    serviceTimeline.length - 1,
    Math.max(0, Math.floor((activeApplication.progress / 100) * serviceTimeline.length))
  );
  const whatsappHref = `${villageIdentity.whatsappHref}?text=${encodeURIComponent(`Saya membutuhkan bantuan untuk pengajuan ${activeApplication.id}`)}`;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <OfficialSeal size="lg" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary">Portal Layanan Publik</p>
              <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                Selamat Datang, Adi Arwan Syah
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
                Pantau status surat, cek verifikator, dan ikuti alur layanan {villageIdentity.governmentName}{" "}
                secara jelas dari rumah.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
                <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">{villageIdentity.district}</span>
                <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">{serviceHoursShort}</span>
              </div>
            </div>
          </div>
          <Button
            render={<Link href="/portal/layanan" />}
            nativeButton={false}
            className="h-12 rounded-lg bg-primary px-6 font-bold text-white hover:bg-primary-dark"
          >
            <Plus className="h-4 w-4" />
            Buat Pengajuan Baru
          </Button>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-slate-200 bg-white shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className={`flex h-11 w-11 items-center justify-center rounded-lg border ${stat.tone}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
                <p className="font-heading text-3xl font-bold text-slate-900">{stat.value}</p>
              </div>
              <h2 className="mt-4 font-heading text-base font-bold text-slate-900">{stat.label}</h2>
              <p className="mt-1 text-sm leading-6 text-slate-500">{stat.desc}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader className="border-b border-slate-100">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <CardTitle className="font-heading text-2xl font-bold text-slate-900">Status Pengajuan Aktif</CardTitle>
                <CardDescription>Nomor tiket layanan dan tahap proses yang sedang berjalan.</CardDescription>
              </div>
              <Badge className={`w-fit border px-3 py-1 font-bold ${statusStyle[activeApplication.status].tone}`}>
                {statusStyle[activeApplication.status].text}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[0.85fr_1.15fr]">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Nomor Tiket</p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-slate-900">{activeApplication.id}</h2>
                <p className="mt-2 text-sm font-semibold text-slate-700">{activeApplication.type}</p>
                <p className="mt-3 text-sm leading-6 text-slate-500">{activeApplication.desc}</p>
                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-500">
                    <span>Progres layanan</span>
                    <span>{activeApplication.progress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200">
                    <div className="h-2 rounded-full bg-primary" style={{ width: `${activeApplication.progress}%` }} />
                  </div>
                </div>
                <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-amber-700">Tindak Lanjut</p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-amber-800">{activeApplication.nextAction}</p>
                </div>
              </div>

              <div className="space-y-4">
                {serviceTimeline.map((step, index) => {
                  const isComplete = index < currentStepIndex || activeApplication.status === "Selesai";
                  const isCurrent = index === currentStepIndex && activeApplication.status === "Diproses";
                  return (
                    <div key={step.title} className="grid grid-cols-[36px_1fr] gap-3">
                      <div className="flex flex-col items-center">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm font-bold ${
                            isComplete
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                              : isCurrent
                                ? "border-primary/30 bg-primary/10 text-primary"
                                : "border-slate-200 bg-slate-50 text-slate-400"
                          }`}
                        >
                          {isComplete ? <CheckCircle2 className="h-4 w-4" /> : index + 1}
                        </div>
                        {index < serviceTimeline.length - 1 && <div className="mt-2 h-10 w-px bg-slate-200" />}
                      </div>
                      <div className="pb-3">
                        <p className="font-heading text-sm font-bold text-slate-900">{step.title}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-500">{step.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="font-heading text-xl font-bold text-slate-900">Petugas Verifikator</CardTitle>
                  <CardDescription>Petugas yang menangani pengajuan aktif.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="font-heading text-lg font-bold text-slate-900">{activeApplication.verifier}</p>
                <p className="mt-1 text-sm font-semibold text-primary">{activeApplication.verifierRole}</p>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Pembaruan terakhir: {activeApplication.updatedAt}. Untuk koreksi data, hubungi petugas melalui kanal resmi desa.
                </p>
              </div>
              <Button
                render={<a href={whatsappHref} />}
                nativeButton={false}
                className="mt-4 h-11 w-full rounded-lg bg-slate-900 font-bold text-white hover:bg-slate-800"
              >
                <MessageSquare className="h-4 w-4" />
                Chat Petugas Desa
              </Button>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                  <Bell className="h-5 w-5" />
                </div>
                <CardTitle className="font-heading text-xl font-bold text-slate-900">Info Desa</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {announcements.map((info) => (
                <Link key={info.title} href="/informasi" className="block rounded-lg border border-slate-200 p-3 transition hover:bg-slate-50">
                  <p className="text-sm font-bold leading-5 text-slate-800">{info.title}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-400">{info.type} - {info.date}</p>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_340px]">
        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader className="border-b border-slate-100">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <CardTitle className="font-heading text-2xl font-bold text-slate-900">Pengajuan Terakhir</CardTitle>
                <CardDescription>Ringkasan layanan terbaru dalam bentuk kartu yang mudah dipindai.</CardDescription>
              </div>
              <Button
                render={<Link href="/portal/riwayat" />}
                nativeButton={false}
                variant="outline"
                className="h-10 rounded-lg font-bold"
              >
                Lihat Semua
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 p-6 md:grid-cols-2">
            {recentApplications.map((app) => {
              const meta = statusStyle[app.status];
              const StatusIcon = meta.icon;
              return (
                <article key={app.id} className="rounded-lg border border-slate-200 bg-white p-4 transition hover:border-primary/30 hover:shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-slate-400">{app.id}</p>
                      <h3 className="mt-1 font-heading text-base font-bold leading-6 text-slate-900">{app.type}</h3>
                    </div>
                    <Badge className={`shrink-0 border font-bold ${meta.tone}`}>
                      <StatusIcon className="mr-1 h-3.5 w-3.5" />
                      {meta.label}
                    </Badge>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-500">{app.desc}</p>
                  <div className="mt-4 grid grid-cols-1 gap-2 text-xs font-semibold text-slate-500 sm:grid-cols-2">
                    <span className="rounded-lg bg-slate-50 px-3 py-2">Tanggal: {app.date}</span>
                    <span className="rounded-lg bg-slate-50 px-3 py-2">Petugas: {app.verifier}</span>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button
                      render={<Link href="/portal/riwayat" />}
                      nativeButton={false}
                      variant="outline"
                      size="sm"
                      className="h-9 flex-1 rounded-lg font-bold"
                    >
                      <Eye className="h-4 w-4" />
                      Detail
                    </Button>
                    {app.status === "Selesai" && (
                      <Button
                        render={<a href={downloadHref(app.id)} download={fileName(app.id)} />}
                        nativeButton={false}
                        size="sm"
                        className="h-9 flex-1 rounded-lg bg-primary font-bold text-white hover:bg-primary-dark"
                      >
                        <Download className="h-4 w-4" />
                        Unduh
                      </Button>
                    )}
                  </div>
                </article>
              );
            })}
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-[#0D2E5A] text-white shadow-sm">
          <CardContent className="p-6">
            <ShieldCheck className="h-9 w-9 text-accent" />
            <h2 className="mt-5 font-heading text-xl font-bold">Tim Pelayanan Desa</h2>
            <p className="mt-2 text-sm leading-6 text-white/70">
              Kanal verifikasi dikelola oleh perangkat desa sesuai bidang layanan.
            </p>
            <div className="mt-5 space-y-3">
              {portalOfficers.map((officer) => (
                <div key={officer.name} className="rounded-lg border border-white/15 bg-white/10 p-3">
                  <p className="font-heading text-sm font-bold text-white">{officer.name}</p>
                  <p className="mt-1 text-xs font-semibold text-accent">{officer.role}</p>
                  <p className="mt-2 text-xs leading-5 text-white/65">{officer.scope}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
