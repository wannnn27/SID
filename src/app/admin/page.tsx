import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  ClipboardList,
  FileSearch,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import { Badge } from "@/frontend/components/ui/badge";
import { Button } from "@/frontend/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/frontend/components/ui/card";
import { applicationHistory, portalOfficers, type ApplicationStatus } from "@/shared/data/portal";
import { serviceHoursShort, villageIdentity } from "@/shared/data/village";

const statusMeta: Record<ApplicationStatus, { label: string; tone: string }> = {
  Selesai: { label: "Selesai", tone: "bg-emerald-50 text-emerald-700" },
  Diproses: { label: "Diproses", tone: "bg-amber-50 text-amber-700" },
  Ditolak: { label: "Perlu Perbaikan", tone: "bg-rose-50 text-rose-700" },
};

const processedCount = applicationHistory.filter((item) => item.status === "Selesai").length;
const activeCount = applicationHistory.filter((item) => item.status === "Diproses").length;
const revisionCount = applicationHistory.filter((item) => item.status === "Ditolak").length;

const stats = [
  { label: "Total Tiket", value: applicationHistory.length, desc: "Semua pengajuan warga", icon: ClipboardList, tone: "bg-blue-50 text-blue-700" },
  { label: "Diproses", value: activeCount, desc: "Menunggu verifikasi", icon: Clock, tone: "bg-amber-50 text-amber-700" },
  { label: "Perlu Perbaikan", value: revisionCount, desc: "Butuh tindak lanjut", icon: AlertCircle, tone: "bg-rose-50 text-rose-700" },
  { label: "Selesai", value: processedCount, desc: "Dokumen siap/selesai", icon: CheckCircle2, tone: "bg-emerald-50 text-emerald-700" },
];

const priorityApplications = applicationHistory
  .filter((item) => item.status !== "Selesai")
  .sort((a, b) => b.documents.filter((doc) => doc.status !== "Valid").length - a.documents.filter((doc) => doc.status !== "Valid").length);

function officerLoad(name: string) {
  return applicationHistory.filter((item) => item.verifier === name).length;
}

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Dashboard Operator Desa</p>
            <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Kotak masuk pengajuan warga
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 md:text-base">
              Admin memahami permintaan warga lewat tiket layanan berisi data pemohon, jenis surat,
              tujuan, dokumen lampiran, petugas verifikator, status, dan catatan tindak lanjut.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
              <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">{villageIdentity.district}</span>
              <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">{serviceHoursShort}</span>
            </div>
          </div>
          <Button
            render={<Link href="/admin/pengajuan" />}
            nativeButton={false}
            className="h-12 rounded-lg bg-primary px-6 font-bold text-white hover:bg-primary-dark"
          >
            Buka Semua Pengajuan
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-slate-200 bg-white shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${stat.tone}`}>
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

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_380px]">
        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader className="border-b border-slate-100">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <CardTitle className="font-heading text-2xl font-bold text-slate-900">Pengajuan Prioritas</CardTitle>
                <CardDescription>Tiket yang perlu dicek petugas terlebih dahulu.</CardDescription>
              </div>
              <Link href="/admin/pengajuan" className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:text-primary-dark">
                Semua pengajuan <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2">
            {priorityApplications.map((item) => {
              const invalidDocs = item.documents.filter((doc) => doc.status !== "Valid").length;
              return (
                <article key={item.id} className="rounded-lg border border-slate-200 bg-white p-4 transition hover:border-primary/30 hover:shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">{item.id}</p>
                      <h2 className="mt-1 font-heading text-base font-bold leading-6 text-slate-900">{item.type}</h2>
                    </div>
                    <Badge className={`shrink-0 border-0 font-bold ${statusMeta[item.status].tone}`}>
                      {statusMeta[item.status].label}
                    </Badge>
                  </div>
                  <dl className="mt-4 grid grid-cols-1 gap-2 text-xs font-semibold text-slate-500 sm:grid-cols-2">
                    <div className="rounded-lg bg-slate-50 px-3 py-2">
                      <dt className="text-slate-400">Pemohon</dt>
                      <dd className="mt-1 text-slate-700">{item.applicantName}</dd>
                    </div>
                    <div className="rounded-lg bg-slate-50 px-3 py-2">
                      <dt className="text-slate-400">Dokumen</dt>
                      <dd className="mt-1 text-slate-700">{invalidDocs === 0 ? "Lengkap" : `${invalidDocs} perlu cek`}</dd>
                    </div>
                  </dl>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{item.purpose}: {item.desc}</p>
                  <Button
                    render={<Link href={`/admin/pengajuan/${item.id}`} />}
                    nativeButton={false}
                    variant="outline"
                    className="mt-4 h-10 w-full rounded-lg font-bold"
                  >
                    Verifikasi Tiket
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </article>
              );
            })}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <FileSearch className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="font-heading text-xl font-bold text-slate-900">Cara Membaca Permintaan</CardTitle>
                  <CardDescription>Format yang dilihat operator.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                "Jenis layanan dan nomor tiket sebagai identitas pengajuan.",
                "Data warga: nama, NIK, alamat, dan kontak.",
                "Tujuan surat agar perangkat desa paham konteks kebutuhan.",
                "Dokumen lampiran untuk dicek valid, kurang, atau perlu perbaikan.",
                "Catatan admin yang akan muncul sebagai tindak lanjut warga.",
              ].map((item, index) => (
                <div key={item} className="flex gap-3 rounded-lg border border-slate-200 p-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">{index + 1}</span>
                  <p className="text-sm font-medium leading-6 text-slate-600">{item}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-[#0D2E5A] text-white shadow-sm">
            <CardContent className="p-5">
              <ShieldCheck className="h-8 w-8 text-accent" />
              <h2 className="mt-4 font-heading text-xl font-bold">Beban Petugas</h2>
              <p className="mt-2 text-sm leading-6 text-white/70">Pantau pembagian tiket agar verifikasi tidak menumpuk pada satu perangkat.</p>
              <div className="mt-5 space-y-3">
                {portalOfficers.map((officer) => (
                  <div key={officer.name} className="rounded-lg border border-white/15 bg-white/10 p-3">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-heading text-sm font-bold">{officer.name}</p>
                        <p className="mt-1 text-xs font-semibold text-accent">{officer.role}</p>
                      </div>
                      <Badge className="bg-white text-[#0D2E5A]">{officerLoad(officer.name)} tiket</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          { title: "Data Warga", text: "Nama, NIK, alamat, dan kontak pemohon tersedia di detail tiket.", icon: Users },
          { title: "Verifikator", text: "Admin bisa melihat dan mengubah petugas penanggung jawab.", icon: UserCheck },
          { title: "Status Warga", text: "Perubahan status menjadi informasi yang dipantau warga di Portal Warga.", icon: CheckCircle2 },
        ].map((item) => (
          <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <item.icon className="h-6 w-6 text-primary" />
            <h2 className="mt-4 font-heading text-lg font-bold text-slate-900">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
