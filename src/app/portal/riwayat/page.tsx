"use client";

import { useEffect, useState } from "react";
import { 
  Search, 
  FileText, 
  Download, 
  Eye, 
  ChevronLeft, 
  ChevronRight,
  MoreVertical,
  CheckCircle2,
  Clock,
  XCircle,
  UserCheck,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/frontend/components/ui/card";
import { Input } from "@/frontend/components/ui/input";
import { Button } from "@/frontend/components/ui/button";
import { Badge } from "@/frontend/components/ui/badge";
import { applicationHistory, serviceTimeline, type ApplicationStatus, type PortalApplication } from "@/shared/data/portal";

const pageSize = 4;
const statusFilters = [
  { value: "Semua", label: "Semua" },
  { value: "Selesai", label: "Selesai" },
  { value: "Diproses", label: "Diproses" },
  { value: "Ditolak", label: "Perlu Perbaikan" },
];

const statusMeta: Record<ApplicationStatus, { icon: typeof CheckCircle2; label: string; tone: string }> = {
  Selesai: { icon: CheckCircle2, label: "Selesai", tone: "bg-emerald-100 text-emerald-700" },
  Diproses: { icon: Clock, label: "Diproses", tone: "bg-amber-100 text-amber-700" },
  Ditolak: { icon: XCircle, label: "Perlu Perbaikan", tone: "bg-rose-100 text-rose-700" },
};

const docStatusMeta: Record<string, { label: string; tone: string }> = {
  Valid: { label: "Valid", tone: "bg-emerald-50 text-emerald-700" },
  "Perlu Cek": { label: "Perlu Cek", tone: "bg-amber-50 text-amber-700" },
  Kurang: { label: "Kurang/Revisi", tone: "bg-rose-50 text-rose-700" },
};

function downloadHref(label: string) {
  return `data:text/plain;charset=utf-8,${encodeURIComponent(`Dokumen ${label}\n\nPortal Warga Desa Datar\nGunakan dokumen resmi bertanda tangan dari Balai Desa untuk keperluan administrasi.`)}`;
}

function fileName(label: string) {
  return `${label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}.txt`;
}

export default function RiwayatPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [currentPage, setCurrentPage] = useState(1);
  const [applications, setApplications] = useState<PortalApplication[]>(applicationHistory);
  const [selectedItem, setSelectedItem] = useState<PortalApplication | null>(null);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void (async () => {
        const response = await fetch("/api/applications", { cache: "no-store" });
        if (!response.ok) return;
        const payload = await response.json();
        setApplications(payload.data?.applications ?? applicationHistory);
      })();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const filteredData = applications.filter(item => {
    const matchesSearch = item.type.toLowerCase().includes(searchTerm.toLowerCase()) || item.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "Semua" || item.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const pageData = filteredData.slice((safePage - 1) * pageSize, safePage * pageSize);
  const startItem = filteredData.length === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endItem = Math.min(safePage * pageSize, filteredData.length);
  const selectedStepIndex = selectedItem
    ? Math.min(serviceTimeline.length - 1, Math.max(0, Math.floor((selectedItem.progress / 100) * serviceTimeline.length)))
    : 0;

  const updateFilter = (status: string) => {
    setFilterStatus(status);
    setCurrentPage(1);
  };

  const updateSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-slate-900 tracking-tight">Riwayat Pengajuan</h1>
          <p className="text-slate-500 mt-1">Pantau status dan unduh dokumen permohonan Anda.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            render={<a href={downloadHref("Laporan Riwayat Pengajuan")} download={fileName("Laporan Riwayat Pengajuan")} />}
            nativeButton={false}
            className="bg-primary hover:bg-primary-dark rounded-xl h-11 px-6 font-bold shadow-lg shadow-primary/20 transition-all active:scale-95"
          >
            Unduh Laporan Riwayat
          </Button>
        </div>
      </div>

      <Card className="overflow-hidden rounded-xl border-slate-200 bg-white shadow-sm">
        <CardHeader className="p-6 md:p-8 border-b border-slate-100 bg-white">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input 
                placeholder="Cari layanan atau ID..." 
                className="pl-10 h-11 bg-slate-50 border-slate-200 rounded-xl focus:ring-primary/20"
                value={searchTerm}
                onChange={(e) => updateSearch(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
              {statusFilters.map((status) => (
                <button
                  key={status.value}
                  onClick={() => updateFilter(status.value)}
                  className={`
                    px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all
                    ${filterStatus === status.value 
                      ? "bg-slate-900 text-white shadow-md" 
                      : "bg-slate-100 text-slate-500 hover:bg-slate-200"}
                  `}
                >
                  {status.label}
                </button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="grid grid-cols-1 gap-4 p-4 md:hidden">
            {pageData.length > 0 ? pageData.map((item) => {
              const meta = statusMeta[item.status];
              const StatusIcon = meta.icon;
              return (
                <article key={item.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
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

                  <p className="mt-3 text-sm leading-6 text-slate-600">{item.desc}</p>
                  <div className="mt-4 grid grid-cols-1 gap-2 text-xs font-semibold text-slate-500">
                    <span className="rounded-lg bg-slate-50 px-3 py-2">Tanggal: {item.date}</span>
                    <span className="rounded-lg bg-slate-50 px-3 py-2">Diperbarui: {item.updatedAt}</span>
                    <span className="rounded-lg bg-slate-50 px-3 py-2">Petugas: {item.verifier}</span>
                  </div>

                  <div className="mt-4">
                    <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-500">
                      <span>Progres layanan</span>
                      <span>{item.progress}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-primary" style={{ width: `${item.progress}%` }} />
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-10 flex-1 rounded-lg font-bold"
                      onClick={() => setSelectedItem(item)}
                    >
                      <Eye className="h-4 w-4" />
                      Detail
                    </Button>
                    {item.status === "Selesai" && (
                      <Button
                        render={<a href={downloadHref(item.id)} download={fileName(item.id)} aria-label={`Unduh dokumen ${item.id}`} />}
                        nativeButton={false}
                        size="sm"
                        className="h-10 flex-1 rounded-lg bg-primary font-bold text-white hover:bg-primary-dark"
                      >
                        <Download className="h-4 w-4" />
                        Unduh
                      </Button>
                    )}
                  </div>
                </article>
              );
            }) : (
              <div className="rounded-xl border border-slate-200 bg-white py-14 text-center">
                <Search className="mx-auto h-9 w-9 text-slate-300" />
                <p className="mt-3 font-bold text-slate-500">Tidak ada riwayat pengajuan ditemukan</p>
                <Button variant="link" onClick={() => {setSearchTerm(""); setFilterStatus("Semua"); setCurrentPage(1);}}>Hapus Filter</Button>
              </div>
            )}
          </div>

          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="text-left px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Layanan</th>
                  <th className="text-left px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">ID Transaksi</th>
                  <th className="text-left px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Tanggal</th>
                  <th className="text-left px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Petugas</th>
                  <th className="text-left px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                  <th className="text-right px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pageData.length > 0 ? pageData.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                          item.status === 'Selesai' ? 'bg-emerald-50 text-emerald-600' : 
                          item.status === 'Diproses' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'
                        }`}>
                          <FileText className="h-5 w-5" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-800">{item.type}</span>
                          <span className="text-xs text-slate-400 line-clamp-1">{item.desc}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6 font-mono text-xs font-bold text-slate-500 uppercase tracking-tighter">{item.id}</td>
                    <td className="px-8 py-6 font-medium text-slate-600">{item.date}</td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-700">{item.verifier}</span>
                        <span className="text-xs text-slate-400">{item.verifierRole}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <Badge className={`border-0 font-bold px-3 py-1 rounded-lg ${item.color}`}>
                        {item.status === "Selesai" && <CheckCircle2 className="mr-1.5 h-3 w-3" />}
                        {item.status === "Diproses" && <Clock className="mr-1.5 h-3 w-3" />}
                        {item.status === "Ditolak" && <XCircle className="mr-1.5 h-3 w-3" />}
                        {statusMeta[item.status].label}
                      </Badge>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-9 w-9 p-0 rounded-lg hover:bg-primary/10 hover:text-primary"
                          onClick={() => setSelectedItem(item)}
                          aria-label={`Lihat detail ${item.id}`}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        {item.status === "Selesai" && (
                          <Button
                            render={<a href={downloadHref(item.id)} download={fileName(item.id)} aria-label={`Unduh dokumen ${item.id}`} />}
                            nativeButton={false}
                            variant="ghost"
                            size="sm"
                            className="h-9 w-9 p-0 rounded-lg hover:bg-primary/10 hover:text-primary"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-9 w-9 p-0 rounded-lg"
                          onClick={() => {
                            setFeedback(`Menu lanjutan untuk ${item.id}: silakan hubungi petugas jika perlu perubahan data.`);
                            window.setTimeout(() => setFeedback(""), 3500);
                          }}
                          aria-label={`Aksi lanjutan ${item.id}`}
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={6} className="px-8 py-20 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <div className="h-16 w-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
                          <Search className="h-8 w-8" />
                        </div>
                        <p className="font-bold text-slate-500">Tidak ada riwayat pengajuan ditemukan</p>
                        <Button variant="link" onClick={() => {setSearchTerm(""); setFilterStatus("Semua"); setCurrentPage(1);}}>Hapus Filter</Button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          <div className="p-6 md:p-8 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Menampilkan {startItem}-{endItem} dari {filteredData.length} data
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={safePage === 1}
                className="h-9 rounded-lg border-slate-200"
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              >
                <ChevronLeft className="h-4 w-4 mr-1" /> Prev
              </Button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                  <Button
                    key={page}
                    variant={safePage === page ? "default" : "ghost"}
                    size="sm"
                    className={`h-9 w-9 p-0 rounded-lg ${safePage === page ? "bg-primary" : ""}`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </Button>
                ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                disabled={safePage === totalPages}
                className="h-9 rounded-lg border-slate-200"
                onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
              >
                Next <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {selectedItem && (
        <Card className="border-primary/20 bg-white shadow-sm">
          <CardContent className="p-5 md:p-6">
            <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary">Detail Pengajuan</p>
                <h2 className="mt-1 font-heading text-2xl font-bold text-slate-900">{selectedItem.type}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {selectedItem.id} - {selectedItem.date} - {selectedItem.desc}
                </p>
              </div>
              <Button variant="outline" className="rounded-lg font-bold" onClick={() => setSelectedItem(null)}>
                Tutup Detail
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-6 pt-6 lg:grid-cols-[0.85fr_1.15fr]">
              <div className="space-y-4">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <UserCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Petugas Verifikator</p>
                      <h3 className="mt-1 font-heading text-lg font-bold text-slate-900">{selectedItem.verifier}</h3>
                      <p className="text-sm font-semibold text-primary">{selectedItem.verifierRole}</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-white p-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Tindak Lanjut</p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-slate-700">{selectedItem.nextAction}</p>
                  <div className="mt-4">
                    <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-500">
                      <span>Progres</span>
                      <span>{selectedItem.progress}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-primary" style={{ width: `${selectedItem.progress}%` }} />
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-white p-4">
                  <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-500">Dokumen Lampiran</p>
                  <div className="space-y-3">
                    {selectedItem.documents && selectedItem.documents.length > 0 ? (
                      selectedItem.documents.map((doc) => (
                        <div key={doc.name} className="flex flex-col gap-2 rounded-lg border border-slate-100 bg-slate-50/50 p-3 text-sm">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-slate-800">{doc.name}</span>
                            <Badge className={`border-0 font-bold px-2 py-0.5 text-xs ${docStatusMeta[doc.status]?.tone ?? "bg-slate-100 text-slate-600"}`}>
                              {docStatusMeta[doc.status]?.label ?? doc.status}
                            </Badge>
                          </div>
                          {doc.fileUrl ? (
                            <a
                              href={doc.fileUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline self-start"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              Lihat File ({doc.fileName || "File"})
                            </a>
                          ) : (
                            <span className="text-xs text-slate-400 font-medium">Belum diunggah</span>
                          )}
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-slate-400 font-medium">Tidak ada lampiran dokumen.</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-500">Timeline Proses Layanan</p>
                <div className="space-y-4">
                  {serviceTimeline.map((step, index) => {
                    const done = index < selectedStepIndex || selectedItem.status === "Selesai";
                    const current = index === selectedStepIndex && selectedItem.status === "Diproses";
                    return (
                      <div key={step.title} className="grid grid-cols-[32px_1fr] gap-3">
                        <div className="flex flex-col items-center">
                          <div
                            className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold ${
                              done
                                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                : current
                                  ? "border-primary/30 bg-primary/10 text-primary"
                                  : "border-slate-200 bg-slate-50 text-slate-400"
                            }`}
                          >
                            {done ? <CheckCircle2 className="h-4 w-4" /> : index + 1}
                          </div>
                          {index < serviceTimeline.length - 1 && <div className="mt-2 h-8 w-px bg-slate-200" />}
                        </div>
                        <div>
                          <p className="font-heading text-sm font-bold text-slate-900">{step.title}</p>
                          <p className="mt-1 text-sm leading-6 text-slate-500">{step.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {feedback && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-700" aria-live="polite">
          {feedback}
        </p>
      )}
    </div>
  );
}
