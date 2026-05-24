"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileCheck2,
  FileText,
  MessageSquare,
  Phone,
  Save,
  Send,
  User,
  UserCheck,
  XCircle,
} from "lucide-react";
import { Badge } from "@/frontend/components/ui/badge";
import { Button } from "@/frontend/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/frontend/components/ui/card";
import { applicationHistory, portalOfficers, serviceTimeline, type ApplicationDocument, type ApplicationStatus, type PortalApplication } from "@/shared/data/portal";

const statusMeta: Record<ApplicationStatus, { label: string; icon: typeof CheckCircle2; tone: string }> = {
  Selesai: { label: "Selesai", icon: CheckCircle2, tone: "bg-emerald-100 text-emerald-700" },
  Diproses: { label: "Diproses", icon: Clock, tone: "bg-amber-100 text-amber-700" },
  Ditolak: { label: "Perlu Perbaikan", icon: XCircle, tone: "bg-rose-100 text-rose-700" },
};

const documentMeta: Record<ApplicationDocument["status"], { label: string; tone: string }> = {
  Valid: { label: "Valid", tone: "bg-emerald-50 text-emerald-700" },
  "Perlu Cek": { label: "Perlu Cek", tone: "bg-amber-50 text-amber-700" },
  Kurang: { label: "Kurang", tone: "bg-rose-50 text-rose-700" },
};

function downloadHref(label: string) {
  return `data:text/plain;charset=utf-8,${encodeURIComponent(`Detail pengajuan ${label}\n\nDashboard Admin Desa Datar\nDokumen ini berisi ringkasan detail pengajuan yang sedang tampil di dashboard admin.`)}`;
}

function fileName(label: string) {
  return `${label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}.txt`;
}

export default function AdminPengajuanDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const seedApplication = applicationHistory.find((item) => item.id === id) ?? null;
  const [application, setApplication] = useState<PortalApplication | null>(seedApplication);
  const [status, setStatus] = useState<ApplicationStatus>(seedApplication?.status ?? "Diproses");
  const [officer, setOfficer] = useState(seedApplication?.verifier ?? portalOfficers[0].name);
  const [note, setNote] = useState("");
  const [feedback, setFeedback] = useState("");
  const [documents, setDocuments] = useState<ApplicationDocument[]>(seedApplication?.documents ?? []);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void (async () => {
        const response = await fetch(`/api/applications/${id}`, { cache: "no-store" });
        if (!response.ok) {
          setMissing(true);
          setLoading(false);
          return;
        }

        const payload = await response.json();
        const nextApplication = payload.data?.application as PortalApplication;
        setApplication(nextApplication);
        setStatus(nextApplication.status);
        setOfficer(nextApplication.verifier);
        setDocuments(nextApplication.documents);
        setLoading(false);
      })();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [id]);

  if (missing) {
    notFound();
  }

  if (!application) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
        <p className="font-bold text-slate-700">Memuat detail pengajuan...</p>
      </div>
    );
  }

  const currentStatus = statusMeta[status];
  const StatusIcon = currentStatus.icon;
  const invalidDocs = documents.filter((doc) => doc.status !== "Valid").length;
  const selectedStepIndex = Math.min(serviceTimeline.length - 1, Math.max(0, Math.floor((application.progress / 100) * serviceTimeline.length)));

  const updateDocument = (name: string, nextStatus: ApplicationDocument["status"]) => {
    setDocuments((current) => current.map((doc) => doc.name === name ? { ...doc, status: nextStatus } : doc));
    setFeedback(`Status dokumen "${name}" diperbarui menjadi ${documentMeta[nextStatus].label}.`);
    window.setTimeout(() => setFeedback(""), 3000);
  };

  const persistVerification = async (input?: {
    nextStatus?: ApplicationStatus;
    nextDocuments?: ApplicationDocument[];
    nextNote?: string;
    nextAction?: string;
  }) => {
    const nextStatus = input?.nextStatus ?? status;
    const nextDocuments = input?.nextDocuments ?? documents;
    const response = await fetch(`/api/applications/${application.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status: nextStatus,
        verifier: officer,
        documents: nextDocuments,
        note: input?.nextNote ?? note,
        nextAction: input?.nextAction,
      }),
    });
    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      setFeedback(payload?.error ?? "Gagal menyimpan verifikasi.");
      window.setTimeout(() => setFeedback(""), 3500);
      return null;
    }

    const updated = payload.data?.application as PortalApplication;
    setApplication(updated);
    setStatus(updated.status);
    setOfficer(updated.verifier);
    setDocuments(updated.documents);
    setNote("");
    return updated;
  };

  const saveVerification = async () => {
    const updated = await persistVerification();
    if (!updated) return;

    setFeedback(`Verifikasi ${application.id} tersimpan. Status: ${statusMeta[updated.status].label}. Petugas: ${updated.verifier}.`);
    window.setTimeout(() => setFeedback(""), 3500);
  };

  const markNeedRevision = async () => {
    setStatus("Ditolak");
    const updated = await persistVerification({
      nextStatus: "Ditolak",
      nextNote: note || "Dokumen perlu diperbaiki atau dilengkapi oleh warga.",
      nextAction: "Warga perlu memperbaiki atau melengkapi dokumen sebelum pengajuan diproses kembali.",
    });
    if (!updated) return;

    setFeedback("Tiket ditandai perlu perbaikan.");
    window.setTimeout(() => setFeedback(""), 3500);
  };

  const markComplete = async () => {
    setStatus("Selesai");
    const validDocuments = documents.map((doc) => ({ ...doc, status: "Valid" as const }));
    setDocuments(validDocuments);
    const updated = await persistVerification({
      nextStatus: "Selesai",
      nextDocuments: validDocuments,
      nextNote: note || "Pengajuan selesai diproses oleh operator desa.",
      nextAction: "Dokumen selesai dan dapat diunduh atau diambil di kantor desa.",
    });
    if (!updated) return;

    setFeedback("Tiket ditandai selesai dan dokumen sudah valid.");
    window.setTimeout(() => setFeedback(""), 3500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/admin/pengajuan" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-dark">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke daftar pengajuan
          </Link>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <h1 className="font-heading text-3xl font-bold tracking-tight text-slate-900">{application.id}</h1>
            <Badge className={`w-fit border-0 font-bold ${currentStatus.tone}`}>
              <StatusIcon className="mr-1.5 h-3.5 w-3.5" />
              {currentStatus.label}
            </Badge>
          </div>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            {application.type} - {application.purpose}. Admin dapat membaca data pemohon, dokumen, catatan, dan menentukan tindak lanjut.
          </p>
          {loading && <p className="mt-2 text-sm font-semibold text-primary">Memuat data terbaru...</p>}
        </div>
        <Button
          render={<a href={downloadHref(application.id)} download={fileName(application.id)} />}
          nativeButton={false}
          className="h-11 rounded-lg bg-primary px-5 font-bold text-white hover:bg-primary-dark"
        >
          <Download className="h-4 w-4" />
          Unduh Detail
        </Button>
      </div>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader className="border-b border-slate-100">
              <CardTitle className="font-heading text-2xl font-bold text-slate-900">Ringkasan Permintaan Warga</CardTitle>
              <CardDescription>Bagian ini menjawab apa yang diminta warga dan untuk keperluan apa.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2">
              {[
                { label: "Jenis Layanan", value: application.type, icon: FileText },
                { label: "Keperluan", value: application.purpose, icon: FileCheck2 },
                { label: "Tanggal Masuk", value: application.date, icon: Clock },
                { label: "Pembaruan", value: application.updatedAt, icon: MessageSquare },
              ].map((item) => (
                <div key={item.label} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </div>
                  <p className="mt-2 text-sm font-bold leading-6 text-slate-800">{item.value}</p>
                </div>
              ))}
              <div className="rounded-lg border border-slate-200 bg-white p-4 md:col-span-2">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Uraian Warga</p>
                <p className="mt-2 text-sm leading-7 text-slate-700">{application.desc}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader className="border-b border-slate-100">
              <CardTitle className="font-heading text-2xl font-bold text-slate-900">Dokumen Lampiran</CardTitle>
              <CardDescription>Tandai dokumen valid, perlu cek, atau kurang agar warga paham tindak lanjutnya.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2">
              {documents.map((doc) => (
                <div key={doc.name} className="rounded-lg border border-slate-200 bg-white p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-heading text-base font-bold text-slate-900">{doc.name}</p>
                      {doc.fileUrl ? (
                        <a
                          href={doc.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Lihat File ({doc.fileName || "File"})
                        </a>
                      ) : (
                        <p className="mt-1 text-xs font-semibold text-slate-400">Belum diunggah</p>
                      )}
                    </div>
                    <Badge className={`border-0 font-bold ${documentMeta[doc.status].tone}`}>{documentMeta[doc.status].label}</Badge>
                  </div>
                  <label className="mt-4 block text-xs font-bold uppercase tracking-widest text-slate-400" htmlFor={`doc-${doc.name}`}>
                    Ubah status dokumen
                  </label>
                  <select
                    id={`doc-${doc.name}`}
                    value={doc.status}
                    onChange={(event) => updateDocument(doc.name, event.target.value as ApplicationDocument["status"])}
                    className="mt-2 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  >
                    {Object.keys(documentMeta).map((statusKey) => (
                      <option key={statusKey} value={statusKey}>{documentMeta[statusKey as ApplicationDocument["status"]].label}</option>
                    ))}
                  </select>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader className="border-b border-slate-100">
              <CardTitle className="font-heading text-2xl font-bold text-slate-900">Timeline Proses</CardTitle>
              <CardDescription>Alur yang juga menjadi dasar status yang dipahami warga.</CardDescription>
            </CardHeader>
            <CardContent className="p-5">
              <div className="space-y-4">
                {serviceTimeline.map((step, index) => {
                  const done = index < selectedStepIndex || status === "Selesai";
                  const current = index === selectedStepIndex && status === "Diproses";
                  return (
                    <div key={step.title} className="grid grid-cols-[36px_1fr] gap-3">
                      <div className="flex flex-col items-center">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm font-bold ${
                            done
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                              : current
                                ? "border-primary/30 bg-primary/10 text-primary"
                                : "border-slate-200 bg-slate-50 text-slate-400"
                          }`}
                        >
                          {done ? <CheckCircle2 className="h-4 w-4" /> : index + 1}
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
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="font-heading text-xl font-bold text-slate-900">Data Pemohon</CardTitle>
                  <CardDescription>Identitas warga pengaju layanan.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                ["Nama", application.applicantName],
                ["NIK", application.applicantNik],
                ["Alamat", application.applicantAddress],
                ["Kontak", application.applicantPhone],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">{label}</p>
                  <p className="mt-1 text-sm font-bold leading-6 text-slate-800">{value}</p>
                </div>
              ))}
              <a
                href={`tel:${application.applicantPhone.replace(/\D/g, "")}`}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
              >
                <Phone className="h-4 w-4" />
                Hubungi Pemohon
              </a>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="font-heading text-xl font-bold text-slate-900">Aksi Verifikasi</CardTitle>
                  <CardDescription>Perbarui status, petugas, catatan, dan tindak lanjut tiket warga.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label htmlFor="admin-status" className="text-xs font-bold uppercase tracking-widest text-slate-500">Status layanan</label>
                <select
                  id="admin-status"
                  value={status}
                  onChange={(event) => setStatus(event.target.value as ApplicationStatus)}
                  className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  {Object.entries(statusMeta).map(([value, meta]) => (
                    <option key={value} value={value}>{meta.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="admin-officer" className="text-xs font-bold uppercase tracking-widest text-slate-500">Petugas verifikator</label>
                <select
                  id="admin-officer"
                  value={officer}
                  onChange={(event) => setOfficer(event.target.value)}
                  className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  {portalOfficers.map((item) => (
                    <option key={item.name} value={item.name}>{item.name} - {item.role}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="admin-note" className="text-xs font-bold uppercase tracking-widest text-slate-500">Catatan untuk warga</label>
                <textarea
                  id="admin-note"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  className="mt-2 min-h-28 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm leading-6 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="Contoh: Mohon unggah surat pengantar RT/RW yang masih berlaku."
                />
              </div>
              {invalidDocs > 0 && (
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm font-semibold leading-6 text-amber-800">
                  <AlertCircle className="mr-2 inline h-4 w-4" />
                  Ada {invalidDocs} dokumen yang belum valid.
                </div>
              )}
              <div className="grid grid-cols-1 gap-2">
                <Button type="button" className="h-11 rounded-lg bg-primary font-bold text-white hover:bg-primary-dark" onClick={saveVerification}>
                  <Save className="h-4 w-4" />
                  Simpan Verifikasi
                </Button>
                <Button type="button" variant="outline" className="h-11 rounded-lg font-bold" onClick={markNeedRevision}>
                  <Send className="h-4 w-4" />
                  Minta Perbaikan
                </Button>
                <Button type="button" variant="outline" className="h-11 rounded-lg font-bold" onClick={markComplete}>
                  <CheckCircle2 className="h-4 w-4" />
                  Tandai Selesai
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="font-heading text-xl font-bold text-slate-900">Catatan Terdahulu</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {application.notes.map((entry) => (
                <div key={`${entry.author}-${entry.time}`} className="rounded-lg border border-slate-200 p-3">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">{entry.author}</p>
                  <p className="mt-1 text-xs text-slate-400">{entry.time}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{entry.message}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      {feedback && (
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700" aria-live="polite">
          {feedback}
        </p>
      )}
    </div>
  );
}
