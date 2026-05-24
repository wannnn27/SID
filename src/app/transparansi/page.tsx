"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ChevronRight, FileDown,
  PieChart, Landmark, ShieldCheck, BookOpen
} from "lucide-react";
import { Badge } from "@/frontend/components/ui/badge";
import { Card, CardContent } from "@/frontend/components/ui/card";

// ─── Data APBDes ─────────────────────────────────────────

const summaryStats = [
  {
    label: "Total Pendapatan",
    value: "Rp 2.847.500.000",
    shortValue: "Rp 2,84 M",
  },
  {
    label: "Total Belanja",
    value: "Rp 2.791.200.000",
    shortValue: "Rp 2,79 M",
  },
  {
    label: "Realisasi Anggaran",
    value: "85%",
    shortValue: "85%",
  },
  {
    label: "Sisa Lebih (SiLPA)",
    value: "Rp 56.300.000",
    shortValue: "Rp 56,3 Jt",
  },
];

const pendapatanItems = [
  { label: "Dana Desa (APBN)", amount: 1200000000, pct: 42 },
  { label: "Alokasi Dana Desa (ADD)", amount: 850000000, pct: 30 },
  { label: "Bagi Hasil Pajak & Retribusi", amount: 320000000, pct: 11 },
  { label: "Pendapatan Asli Desa (PADes)", amount: 277500000, pct: 10 },
  { label: "Bantuan Keuangan Provinsi/Kabupaten", amount: 200000000, pct: 7 },
];

const belanjaItems = [
  { label: "Bidang Penyelenggaraan Pemerintahan Desa", amount: 698000000, pct: 25, color: "bg-blue-500" },
  { label: "Bidang Pembangunan Desa", amount: 1116000000, pct: 40, color: "bg-green-500" },
  { label: "Bidang Pembinaan Kemasyarakatan", amount: 279120000, pct: 10, color: "bg-purple-500" },
  { label: "Bidang Pemberdayaan Masyarakat", amount: 418680000, pct: 15, color: "bg-amber-500" },
  { label: "Bidang Penanggulangan Bencana & Darurat", amount: 279400000, pct: 10, color: "bg-red-500" },
];

const realisasiProjects = [
  { name: "Pembangunan Jalan Rabat Beton Dusun Tanetang", budget: 350000000, realisasi: 87, status: "Berjalan" },
  { name: "Renovasi Balai Desa", budget: 200000000, realisasi: 100, status: "Selesai" },
  { name: "Pembangunan Drainase RW 02 & RW 04", budget: 180000000, realisasi: 65, status: "Berjalan" },
  { name: "Pengadaan Perlengkapan Posyandu", budget: 45000000, realisasi: 100, status: "Selesai" },
  { name: "Pelatihan BUMDes & UMKM", budget: 60000000, realisasi: 40, status: "Berjalan" },
  { name: "Program Beasiswa Siswa Berprestasi", budget: 30000000, realisasi: 100, status: "Selesai" },
];

const dokumenPublik = [
  { name: "APBDes TA 2026 (Ditetapkan)", type: "PDF", size: "1.2 MB" },
  { name: "Laporan Realisasi Semester I 2026", type: "PDF", size: "0.8 MB" },
  { name: "RKPDes 2026", type: "PDF", size: "2.1 MB" },
  { name: "RPJMDes 2023-2028", type: "PDF", size: "4.5 MB" },
  { name: "Laporan Pertanggungjawaban APBDes 2025", type: "PDF", size: "3.2 MB" },
  { name: "Laporan Realisasi Semester II 2025", type: "PDF", size: "0.9 MB" },
];

function formatRupiah(amount: number) {
  if (amount >= 1_000_000_000) return `Rp ${(amount / 1_000_000_000).toFixed(2)} M`;
  if (amount >= 1_000_000) return `Rp ${(amount / 1_000_000).toFixed(0)} Jt`;
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

type TabKey = "pendapatan" | "belanja" | "realisasi";

function documentDownloadHref(name: string) {
  const content = `Dokumen ${name}\n\nPortal Transparansi Desa Datar\nSilakan hubungi Balai Desa untuk salinan resmi bertanda tangan.`;
  return `data:text/plain;charset=utf-8,${encodeURIComponent(content)}`;
}

function documentFileName(name: string) {
  return `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}.txt`;
}

export default function TransparansiPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("pendapatan");

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50">

      {/* ── 1. PAGE HEADER ── */}
      <section className="relative overflow-hidden bg-[#0D2E5A] py-16 text-white lg:py-24">
        <div className="absolute inset-0 official-pattern opacity-25"></div>

        <div className="container mx-auto px-4 relative z-10">
          <nav className="inline-flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-lg text-sm text-white/80 mb-8 border border-white/15 shadow-sm">
            <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white font-medium">Transparansi Anggaran</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-start gap-6 lg:gap-8 max-w-4xl">
            <div className="p-4 bg-white/10 border border-white/20 rounded-lg hidden md:flex items-center justify-center shadow-lg shrink-0">
              <ShieldCheck className="h-12 w-12 text-emerald-400" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white tracking-tight mb-6 leading-tight">
                Transparansi Anggaran
              </h1>
              <p className="text-lg md:text-xl text-white/70 font-sans leading-relaxed">
                Laporan keuangan dan realisasi APBDes Desa Datar Tahun Anggaran 2026. Kami berkomitmen penuh pada keterbukaan dan akuntabilitas pengelolaan keuangan desa demi kesejahteraan warga.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SUMMARY STATS ── */}
      <section className="py-14 lg:py-16 bg-white border-b border-border/40">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Landmark className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold font-heading text-slate-900">Ringkasan APBDes 2026</h2>
              <p className="text-sm text-slate-500">Data per 14 Mei 2026 (Semester I)</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {summaryStats.map((stat, i) => (
              <Card key={i} className="border-border/50 bg-white hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <p className="text-sm text-slate-500 font-medium mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold font-heading text-slate-900">{stat.shortValue}</p>
                  <p className="text-xs text-slate-400 mt-1">{stat.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. APBDes BREAKDOWN TABS ── */}
      <section className="py-14 lg:py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
              <PieChart className="h-3.5 w-3.5 mr-1.5" /> Rincian Anggaran
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-4 tracking-tight">
              Detail APBDes TA 2026
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Rincian lengkap pos pendapatan, belanja, dan realisasi program kerja Desa Datar.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center mb-10">
            <div className="bg-white rounded-lg p-1.5 border border-border/50 shadow-sm inline-flex gap-1">
              {(["pendapatan", "belanja", "realisasi"] as TabKey[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 capitalize ${
                    activeTab === tab
                      ? "bg-primary text-white shadow-md"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {tab === "pendapatan" ? "Pendapatan" : tab === "belanja" ? "Belanja" : "Realisasi Program"}
                </button>
              ))}
            </div>
          </div>

          {/* Pendapatan Tab */}
          {activeTab === "pendapatan" && (
            <div className="max-w-4xl mx-auto space-y-5 animate-in fade-in duration-300">
              {pendapatanItems.map((item, i) => (
                <Card key={i} className="bg-white border-border/50 shadow-sm overflow-hidden">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="h-7 w-7 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs font-bold">{i + 1}</span>
                        <span className="font-semibold text-slate-800">{item.label}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-slate-900">{formatRupiah(item.amount)}</span>
                        <span className="text-xs text-slate-400 ml-2">({item.pct}%)</span>
                      </div>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full transition-all duration-700"
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
              <Card className="bg-green-600 border-0 text-white">
                <CardContent className="p-5 flex items-center justify-between">
                  <span className="font-bold text-lg">Total Pendapatan</span>
                  <span className="font-bold text-2xl">Rp 2.847.500.000</span>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Belanja Tab */}
          {activeTab === "belanja" && (
            <div className="max-w-4xl mx-auto space-y-5 animate-in fade-in duration-300">
              {belanjaItems.map((item, i) => (
                <Card key={i} className="bg-white border-border/50 shadow-sm overflow-hidden">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className={`h-3 w-3 rounded-full ${item.color}`} />
                        <span className="font-semibold text-slate-800">{item.label}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-slate-900">{formatRupiah(item.amount)}</span>
                        <span className="text-xs text-slate-400 ml-2">({item.pct}%)</span>
                      </div>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${item.color}`}
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
              <Card className="bg-red-600 border-0 text-white">
                <CardContent className="p-5 flex items-center justify-between">
                  <span className="font-bold text-lg">Total Belanja</span>
                  <span className="font-bold text-2xl">Rp 2.791.200.000</span>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Realisasi Tab */}
          {activeTab === "realisasi" && (
            <div className="max-w-4xl mx-auto animate-in fade-in duration-300">
              <div className="bg-white rounded-lg border border-border/50 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-border/50">
                        <th className="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider w-1/2">Program / Kegiatan</th>
                        <th className="text-right px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Anggaran</th>
                        <th className="text-center px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Realisasi</th>
                        <th className="text-center px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/40">
                      {realisasiProjects.map((proj, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-5">
                            <p className="font-semibold text-slate-800">{proj.name}</p>
                          </td>
                          <td className="px-6 py-5 text-right font-medium text-slate-700">
                            {formatRupiah(proj.budget)}
                          </td>
                          <td className="px-6 py-5">
                            <div className="flex items-center gap-3">
                              <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${proj.realisasi === 100 ? "bg-green-500" : "bg-blue-500"}`}
                                  style={{ width: `${proj.realisasi}%` }}
                                />
                              </div>
                              <span className="text-sm font-bold text-slate-700 w-10 text-right">{proj.realisasi}%</span>
                            </div>
                          </td>
                          <td className="px-6 py-5 text-center">
                            <Badge className={`font-bold border-0 text-xs ${
                              proj.status === "Selesai"
                                ? "bg-green-100 text-green-700"
                                : "bg-blue-100 text-blue-700"
                            }`}>
                              {proj.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── 4. DOKUMEN PUBLIK ── */}
      <section className="py-14 lg:py-20 bg-white border-t border-border/40">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-primary/10 rounded-lg">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold font-heading text-slate-900">Dokumen Publik</h2>
              <p className="text-sm text-slate-500">Unduh dokumen resmi perencanaan dan laporan keuangan desa</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {dokumenPublik.map((doc, i) => (
              <Card key={i} className="group bg-white border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="h-12 w-12 rounded-xl bg-red-100 flex flex-col items-center justify-center shrink-0">
                      <span className="text-[10px] font-black text-red-600 uppercase leading-none">{doc.type}</span>
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-800 leading-snug text-sm group-hover:text-primary transition-colors line-clamp-2">
                        {doc.name}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">{doc.size}</p>
                    </div>
                  </div>
                  <a
                    href={documentDownloadHref(doc.name)}
                    download={documentFileName(doc.name)}
                    className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 hover:bg-primary hover:text-white text-primary transition-colors"
                    aria-label={`Unduh ${doc.name}`}
                  >
                    <FileDown className="h-5 w-5" />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. COMMITMENT BANNER ── */}
      <section className="py-16 bg-gradient-to-br from-[#0D2E5A] to-[#1A4B8C]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 mb-6">
              <ShieldCheck className="h-8 w-8 text-accent" />
            </div>
            <h2 className="text-3xl font-bold font-heading mb-4">Komitmen Kami: Tata Kelola Bersih</h2>
            <p className="text-white/75 text-lg leading-relaxed mb-8">
              Pemerintah Desa Datar berkomitmen untuk mengelola keuangan desa secara transparan, akuntabel, dan bebas dari KKN demi kesejahteraan seluruh warga.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              {[
                { label: "Transparan", desc: "Semua laporan dapat diakses publik" },
                { label: "Akuntabel", desc: "Diaudit oleh Inspektorat Kabupaten" },
                { label: "Partisipatif", desc: "Melibatkan warga dalam musyawarah" },
              ].map((item, i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-5">
                  <p className="font-bold text-accent text-lg mb-1">{item.label}</p>
                  <p className="text-white/60 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
