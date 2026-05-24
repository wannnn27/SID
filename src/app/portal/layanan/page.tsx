"use client";

import { useEffect, useState } from "react";
import { 
  FileText, 
  MapPin, 
  Building2, 
  Activity, 
  ArrowRight, 
  ArrowLeft,
  Upload,
  Send,
  CheckCircle2,
  Info
} from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/frontend/components/ui/card";
import { Input } from "@/frontend/components/ui/input";
import { Button } from "@/frontend/components/ui/button";
import { Label } from "@/frontend/components/ui/label";

const serviceCatalog = [
  { id: "ktp", title: "Surat Pengantar KTP", desc: "Permohonan pengantar pembuatan KTP baru atau penggantian rusak/hilang.", icon: FileText, color: "bg-blue-500", requirements: ["Foto KK", "KTP Lama (jika ada)", "Surat Kehilangan (jika hilang)"] },
  { id: "domisili", title: "Surat Keterangan Domisili", desc: "Surat keterangan tempat tinggal untuk perorangan atau badan usaha.", icon: MapPin, color: "bg-emerald-500", requirements: ["Foto KTP", "Foto KK", "Surat Pengantar RT/RW"] },
  { id: "sku", title: "Surat Keterangan Usaha", desc: "Legalitas keterangan memiliki usaha di wilayah Desa Datar.", icon: Building2, color: "bg-amber-500", requirements: ["Foto KTP", "Foto Usaha", "Surat Pengantar RT/RW"] },
  { id: "sktm", title: "Surat Keterangan Tidak Mampu", desc: "Surat keterangan untuk keringanan biaya atau bantuan sosial.", icon: Activity, color: "bg-rose-500", requirements: ["Foto KTP", "Foto KK", "Surat Pengantar RT/RW", "Foto Rumah"] },
];

export default function LayananPortalPage() {
  const [selectedService, setSelectedService] = useState<typeof serviceCatalog[0] | null>(null);
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedId, setSubmittedId] = useState("");
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, string>>({});
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, File>>({});
  const [formError, setFormError] = useState("");
  const [purpose, setPurpose] = useState("");
  const [applicant, setApplicant] = useState({
    name: "Warga Desa",
    nik: "-",
  });

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void (async () => {
        const response = await fetch("/api/auth/me", { cache: "no-store" });
        if (!response.ok) return;

        const payload = await response.json();
        const user = payload.data?.user;
        setApplicant({
          name: user?.name ?? "Warga Desa",
          nik: user?.nik ?? user?.identifier ?? "-",
        });
      })();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const handleSelectService = (service: typeof serviceCatalog[0]) => {
    setSelectedService(service);
    setStep(1);
    setUploadedDocs({});
    setUploadedFiles({});
    setFormError("");
    setPurpose("");
  };

  const handleNext = () => setStep(2);
  const handleBack = () => {
    if (step === 1) setSelectedService(null);
    else setStep(1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService) return;
    const missingDocs = selectedService.requirements.filter((req) => !uploadedDocs[req]);

    if (purpose.trim().length < 10) {
      setFormError("Keperluan surat minimal 10 karakter.");
      setStep(1);
      return;
    }

    if (missingDocs.length > 0) {
      setFormError(`Lengkapi dokumen: ${missingDocs.join(", ")}.`);
      return;
    }

    setFormError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: selectedService.id,
          type: selectedService.title,
          purpose: purpose.trim(),
          desc: selectedService.desc,
          documents: selectedService.requirements,
        }),
      });
      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        setFormError(payload?.error ?? "Gagal mengirim pengajuan. Silakan coba lagi.");
        setIsSubmitting(false);
        return;
      }

      const appId = payload.data?.application?.id;
      if (!appId) {
        setFormError("Gagal mendapatkan ID pengajuan.");
        setIsSubmitting(false);
        return;
      }

      // Upload each file sequentially
      for (const req of selectedService.requirements) {
        const file = uploadedFiles[req];
        if (file) {
          const fileFormData = new FormData();
          fileFormData.append("file", file);
          fileFormData.append("documentName", req);

          const docResponse = await fetch(`/api/applications/${appId}/documents`, {
            method: "POST",
            body: fileFormData,
          });

          if (!docResponse.ok) {
            const docPayload = await docResponse.json().catch(() => null);
            throw new Error(docPayload?.error ?? `Gagal mengunggah dokumen: ${req}`);
          }
        }
      }

      setSubmittedId(appId);
      setSubmitted(true);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Terjadi kesalahan saat mengunggah dokumen.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 animate-in zoom-in-95 duration-500">
        <div className="h-24 w-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shadow-xl shadow-emerald-200">
          <CheckCircle2 className="h-12 w-12" />
        </div>
        <div className="space-y-2 max-w-md">
          <h2 className="text-3xl font-heading font-bold text-slate-900 tracking-tight">Pengajuan Berhasil!</h2>
          <p className="text-slate-500">
            Permohonan <strong>{selectedService?.title}</strong> Anda telah dikirim ke sistem layanan
            {submittedId ? <> dengan nomor tiket <strong>{submittedId}</strong></> : null}. Silakan pantau statusnya di menu Riwayat.
          </p>
        </div>
        <div className="flex gap-4 pt-4">
          <Button variant="outline" className="rounded-xl px-8 h-12 font-bold" onClick={() => {setSubmitted(false); setSelectedService(null)}}>
            Kembali ke Layanan
          </Button>
          <Button render={<Link href="/portal/riwayat" />} nativeButton={false} className="bg-primary hover:bg-primary-dark rounded-xl px-8 h-12 font-bold">
            Cek Riwayat
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center gap-4">
        {selectedService && (
          <Button variant="ghost" size="icon" onClick={handleBack} className="rounded-xl h-10 w-10">
            <ArrowLeft className="h-6 w-6" />
          </Button>
        )}
        <div>
          <h1 className="text-3xl font-heading font-bold text-slate-900 tracking-tight">
            {selectedService ? selectedService.title : "Pilih Layanan"}
          </h1>
          <p className="text-slate-500 mt-1">
            {selectedService ? "Lengkapi formulir di bawah ini dengan benar." : "Silakan pilih jenis permohonan surat yang Anda butuhkan."}
          </p>
        </div>
      </div>

      {!selectedService ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {serviceCatalog.map((service) => (
            <button
              key={service.id} 
              type="button"
              className="group text-left"
              onClick={() => handleSelectService(service)}
            >
              <Card className="h-full overflow-hidden rounded-xl border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-md">
                <CardContent className="p-8 flex items-start gap-6">
                  <div className={`h-16 w-16 rounded-xl flex items-center justify-center text-white ${service.color} shadow-lg group-hover:scale-105 transition-transform`}>
                    <service.icon className="h-8 w-8" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <h3 className="text-xl font-heading font-bold text-slate-900 group-hover:text-primary transition-colors">{service.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{service.desc}</p>
                    <div className="pt-2 flex items-center text-primary font-bold text-sm">
                      Mulai Pengajuan <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </button>
          ))}
        </div>
      ) : (
        <div className="max-w-4xl mx-auto">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-10">
            <div className="flex items-center gap-4 bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-100">
              <div className={`flex items-center gap-2 ${step === 1 ? 'text-primary' : 'text-emerald-500'}`}>
                <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-sm ${step === 1 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-emerald-50'}`}>
                  {step === 1 ? '1' : <CheckCircle2 className="h-5 w-5" />}
                </div>
                <span className="text-sm font-bold">Data Utama</span>
              </div>
              <div className="h-px w-10 bg-slate-200" />
              <div className={`flex items-center gap-2 ${step === 2 ? 'text-primary' : 'text-slate-300'}`}>
                <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-sm ${step === 2 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100'}`}>
                  2
                </div>
                <span className="text-sm font-bold">Unggah Dokumen</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <Card className="overflow-hidden rounded-xl border-slate-200 bg-white shadow-sm">
              <CardContent className="p-8 md:p-12">
                {step === 1 ? (
                  <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="bg-slate-50 p-6 rounded-2xl flex gap-4 items-start border border-slate-100">
                      <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <div className="text-sm text-slate-600 leading-relaxed">
                        Data Anda di bawah ini diambil otomatis dari database profil warga. Harap pastikan kebenarannya sebelum melanjutkan.
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-sm font-bold text-slate-700">Nama Lengkap</Label>
                        <Input value={applicant.name} disabled className="bg-slate-100 border-slate-200 rounded-xl h-12" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm font-bold text-slate-700">NIK</Label>
                        <Input value={applicant.nik} disabled className="bg-slate-100 border-slate-200 rounded-xl h-12" />
                      </div>
                      <div className="md:col-span-2 space-y-2">
                        <Label className="text-sm font-bold text-slate-700">Keperluan Surat</Label>
                        <textarea 
                          className="w-full min-h-[120px] bg-white border border-slate-200 rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                          placeholder="Jelaskan secara singkat tujuan Anda mengajukan surat ini..."
                          value={purpose}
                          onChange={(event) => setPurpose(event.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="space-y-4">
                      <h4 className="text-lg font-bold text-slate-900">Persyaratan Dokumen</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {selectedService.requirements.map((req, i) => (
                          <div key={i} className="relative group">
                            <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">{req}</Label>
                            <label className="border-2 border-dashed border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center gap-2 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer bg-slate-50/50">
                              <Upload className="h-8 w-8 text-slate-300 group-hover:text-primary transition-colors" />
                              <span className="text-sm text-slate-500 font-medium">
                                {uploadedDocs[req] || "Klik untuk unggah"}
                              </span>
                              <span className="text-[10px] text-slate-400">JPG, PNG atau PDF (Maks. 2MB)</span>
                              <input
                                type="file"
                                accept=".jpg,.jpeg,.png,.pdf"
                                className="sr-only"
                                required
                                onChange={(event) => {
                                  const file = event.target.files?.[0];
                                  if (file) {
                                    setUploadedDocs((docs) => ({ ...docs, [req]: file.name }));
                                    setUploadedFiles((files) => ({ ...files, [req]: file }));
                                    setFormError("");
                                  }
                                }}
                              />
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
              {formError && (
                <div className="mx-8 mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 md:mx-12" aria-live="polite">
                  {formError}
                </div>
              )}
              <CardFooter className="p-8 md:p-12 pt-0 flex justify-between gap-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  className="rounded-xl h-12 px-8 font-bold" 
                  onClick={handleBack}
                >
                  Kembali
                </Button>
                {step === 1 ? (
                  <Button 
                    type="button" 
                    className="bg-primary hover:bg-primary-dark rounded-xl h-12 px-8 font-bold shadow-lg shadow-primary/20"
                    onClick={handleNext}
                  >
                    Lanjutkan <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button 
                    type="submit" 
                    className="bg-primary hover:bg-primary-dark rounded-xl h-12 px-10 font-bold shadow-lg shadow-primary/20"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Mengirim..." : (
                      <>Kirim Permohonan <Send className="ml-2 h-4 w-4" /></>
                    )}
                  </Button>
                )}
              </CardFooter>
            </Card>
          </form>
        </div>
      )}
    </div>
  );
}
