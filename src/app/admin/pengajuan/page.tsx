"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileText,
  Search,
  XCircle,
} from "lucide-react";
import { Badge } from "@/frontend/components/ui/badge";
import { Button } from "@/frontend/components/ui/button";
import { Card, CardContent, CardHeader } from "@/frontend/components/ui/card";
import { Input } from "@/frontend/components/ui/input";
import { applicationHistory, type ApplicationStatus, type PortalApplication } from "@/shared/data/portal";

const statusOptions: { value: "Semua" | ApplicationStatus; label: string }[] = [
  { value: "Semua", label: "Semua" },
  { value: "Diproses", label: "Diproses" },
  { value: "Ditolak", label: "Perlu Perbaikan" },
  { value: "Selesai", label: "Selesai" },
];

const statusMeta: Record<ApplicationStatus, { label: string; icon: typeof CheckCircle2; tone: string }> = {
  Selesai: { label: "Selesai", icon: CheckCircle2, tone: "bg-emerald-100 text-emerald-700" },
  Diproses: { label: "Diproses", icon: Clock, tone: "bg-amber-100 text-amber-700" },
  Ditolak: { label: "Perlu Perbaikan", icon: XCircle, tone: "bg-rose-100 text-rose-700" },
};

function downloadHref(label: string) {
  return `data:text/plain;charset=utf-8,${encodeURIComponent(`Rekap pengajuan ${label}\n\nDashboard Admin Desa Datar\nDokumen ini berisi ringkasan data pengajuan yang sedang tampil di dashboard admin.`)}`;
}

function fileName(label: string) {
  return `${label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}.txt`;
}

export default function AdminPengajuanPage() {
  const [query, setQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"Semua" | ApplicationStatus>("Semua");
  const [applications, setApplications] = useState<PortalApplication[]>(applicationHistory);
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(true);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return applications.filter((item) => {
      const matchesStatus = filterStatus === "Semua" || item.status === filterStatus;
      const matchesQuery =
        !normalized ||
        item.id.toLowerCase().includes(normalized) ||
        item.type.toLowerCase().includes(normalized) ||
        item.applicantName.toLowerCase().includes(normalized) ||
        item.applicantNik.includes(normalized);
      return matchesStatus && matchesQuery;
    });
  }, [applications, filterStatus, query]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const initialQuery = new URLSearchParams(window.location.search).get("cari");
      if (initialQuery) {
        setQuery(initialQuery);
      }

      void (async () => {
        const response = await fetch("/api/applications", { cache: "no-store" });
        if (!response.ok) {
          setFeedback("Gagal memuat data pengajuan. Periksa sesi admin atau muat ulang halaman.");
          setLoading(false);
          return;
        }

        const payload = await response.json();
        setApplications(payload.data?.applications ?? applicationHistory);
        setLoading(false);
      })();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const updateStatus = async (id: string, nextStatus: ApplicationStatus) => {
    const response = await fetch(`/api/applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status: nextStatus,
        note: `Status diperbarui menjadi ${statusMeta[nextStatus].label} oleh operator desa.`,
      }),
    });
    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      setFeedback(payload?.error ?? `Gagal memperbarui status ${id}.`);
      window.setTimeout(() => setFeedback(""), 3000);
      return;
    }

    const updated = payload.data?.application as PortalApplication | undefined;
    if (updated) {
      setApplications((current) => current.map((item) => item.id === id ? updated : item));
    }

    setFeedback(`Status ${id} diperbarui menjadi ${statusMeta[nextStatus].label}.`);
    window.setTimeout(() => setFeedback(""), 3000);
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Kotak Masuk Operator</p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-900">Pengajuan Warga</h1>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
            Daftar ini memperlihatkan inti permintaan warga: pemohon, NIK, jenis layanan, tujuan,
            kelengkapan dokumen, petugas, dan status tindak lanjut.
          </p>
          {loading && <p className="mt-2 text-sm font-semibold text-primary">Memuat data pengajuan...</p>}
        </div>
        <Button
          render={<a href={downloadHref("Semua Pengajuan")} download={fileName("Semua Pengajuan")} />}
          nativeButton={false}
          className="h-11 rounded-lg bg-primary px-5 font-bold text-white hover:bg-primary-dark"
        >
          <Download className="h-4 w-4" />
          Unduh Rekap
        </Button>
      </section>

      <Card className="overflow-hidden border-slate-200 bg-white shadow-sm">
        <CardHeader className="border-b border-slate-100 p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-11 rounded-lg border-slate-200 pl-10"
                placeholder="Cari tiket, nama, NIK, atau layanan..."
              />
            </div>
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {statusOptions.map((status) => (
                <button
                  key={status.value}
                  type="button"
                  onClick={() => setFilterStatus(status.value)}
                  className={`shrink-0 rounded-lg px-4 py-2 text-sm font-bold transition ${
                    filterStatus === status.value ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {status.label}
                </button>
              ))}
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="grid grid-cols-1 gap-4 p-4 lg:hidden">
            {filtered.map((item) => {
              const currentStatus = item.status;
              const meta = statusMeta[currentStatus];
              const StatusIcon = meta.icon;
              const invalidDocs = item.documents.filter((doc) => doc.status !== "Valid").length;
              return (
                <article key={item.id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">{item.id}</p>
                      <h2 className="mt-1 font-heading text-base font-bold leading-6 text-slate-900">{item.type}</h2>
                    </div>
                    <Badge className={`shrink-0 border-0 font-bold ${meta.tone}`}>
                      <StatusIcon className="mr-1.5 h-3.5 w-3.5" />
                      {meta.label}
                    </Badge>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-2 text-xs font-semibold text-slate-500">
                    <span className="rounded-lg bg-slate-50 px-3 py-2">Pemohon: {item.applicantName}</span>
                    <span className="rounded-lg bg-slate-50 px-3 py-2">NIK: {item.applicantNik}</span>
                    <span className="rounded-lg bg-slate-50 px-3 py-2">Dokumen: {invalidDocs === 0 ? "Lengkap" : `${invalidDocs} perlu cek`}</span>
                    <span className="rounded-lg bg-slate-50 px-3 py-2">Petugas: {item.verifier}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{item.purpose}: {item.desc}</p>
                  <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto]">
                    <label className="sr-only" htmlFor={`status-mobile-${item.id}`}>Ubah status {item.id}</label>
                    <select
                      id={`status-mobile-${item.id}`}
                      value={currentStatus}
                      onChange={(event) => updateStatus(item.id, event.target.value as ApplicationStatus)}
                      className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    >
                      {statusOptions.filter((status) => status.value !== "Semua").map((status) => (
                        <option key={status.value} value={status.value}>{status.label}</option>
                      ))}
                    </select>
                    <Button
                      render={<Link href={`/admin/pengajuan/${item.id}`} />}
                      nativeButton={false}
                      variant="outline"
                      className="h-10 rounded-lg font-bold"
                    >
                      <Eye className="h-4 w-4" />
                      Detail
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50">
                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-widest text-slate-400">Tiket</th>
                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-widest text-slate-400">Pemohon</th>
                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-widest text-slate-400">Permintaan</th>
                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-widest text-slate-400">Dokumen</th>
                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-widest text-slate-400">Petugas</th>
                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-widest text-slate-400">Status</th>
                  <th className="px-5 py-4 text-right text-xs font-bold uppercase tracking-widest text-slate-400">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((item) => {
                  const currentStatus = item.status;
                  const meta = statusMeta[currentStatus];
                  const StatusIcon = meta.icon;
                  const invalidDocs = item.documents.filter((doc) => doc.status !== "Valid").length;
                  return (
                    <tr key={item.id} className="transition hover:bg-slate-50/70">
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <FileText className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">{item.id}</p>
                            <p className="mt-1 text-xs text-slate-400">{item.date}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-5">
                        <p className="font-bold text-slate-800">{item.applicantName}</p>
                        <p className="mt-1 font-mono text-xs text-slate-400">{item.applicantNik}</p>
                      </td>
                      <td className="max-w-[290px] px-5 py-5">
                        <p className="font-bold text-slate-800">{item.type}</p>
                        <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">{item.purpose}: {item.desc}</p>
                      </td>
                      <td className="px-5 py-5">
                        <Badge className={`border-0 font-bold ${invalidDocs === 0 ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                          {invalidDocs === 0 ? <CheckCircle2 className="mr-1 h-3.5 w-3.5" /> : <AlertCircle className="mr-1 h-3.5 w-3.5" />}
                          {invalidDocs === 0 ? "Lengkap" : `${invalidDocs} cek`}
                        </Badge>
                      </td>
                      <td className="px-5 py-5">
                        <p className="font-bold text-slate-700">{item.verifier}</p>
                        <p className="mt-1 text-xs text-slate-400">{item.verifierRole}</p>
                      </td>
                      <td className="px-5 py-5">
                        <div className="space-y-2">
                          <Badge className={`border-0 font-bold ${meta.tone}`}>
                            <StatusIcon className="mr-1.5 h-3.5 w-3.5" />
                            {meta.label}
                          </Badge>
                          <label className="sr-only" htmlFor={`status-${item.id}`}>Ubah status {item.id}</label>
                          <select
                            id={`status-${item.id}`}
                            value={currentStatus}
                            onChange={(event) => updateStatus(item.id, event.target.value as ApplicationStatus)}
                            className="block h-9 rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-600 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                          >
                            {statusOptions.filter((status) => status.value !== "Semua").map((status) => (
                              <option key={status.value} value={status.value}>{status.label}</option>
                            ))}
                          </select>
                        </div>
                      </td>
                      <td className="px-5 py-5 text-right">
                        <Button
                          render={<Link href={`/admin/pengajuan/${item.id}`} />}
                          nativeButton={false}
                          variant="outline"
                          className="h-9 rounded-lg font-bold"
                        >
                          Detail
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="py-16 text-center">
              <Search className="mx-auto h-10 w-10 text-slate-300" />
              <p className="mt-3 font-bold text-slate-600">Pengajuan tidak ditemukan</p>
              <Button
                variant="link"
                onClick={() => {
                  setQuery("");
                  setFilterStatus("Semua");
                }}
              >
                Reset pencarian
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {feedback && (
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700" aria-live="polite">
          {feedback}
        </p>
      )}
    </div>
  );
}
