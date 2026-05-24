"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, ChevronRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/frontend/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/frontend/components/ui/card";
import { Input } from "@/frontend/components/ui/input";
import { Label } from "@/frontend/components/ui/label";
import { serviceHours, serviceHoursShort, villageIdentity } from "@/shared/data/village";

export default function KontakPage() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [preparedMessage, setPreparedMessage] = useState("");
  const mapsQuery = encodeURIComponent(villageIdentity.mapsQuery);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (name.trim().length < 3) {
      setError("Nama minimal 3 karakter.");
      return;
    }

    if (contact.trim().length < 6) {
      setError("Isi nomor HP atau email yang bisa dihubungi.");
      return;
    }

    if (message.trim().length < 15) {
      setError("Pesan minimal 15 karakter agar petugas memahami kebutuhan Anda.");
      return;
    }

    setError("");
    setSubmitting(true);
    window.setTimeout(() => {
      const summary = `Nama: ${name.trim()}\nKontak: ${contact.trim()}\nPesan: ${message.trim()}`;
      setSubmitting(false);
      setPreparedMessage(summary);
      setStatus("Pesan sudah siap. Lanjutkan melalui WhatsApp atau email resmi desa agar petugas dapat menindaklanjuti.");
      setName("");
      setContact("");
      setMessage("");
    }, 700);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <section className="bg-[#0D2E5A] py-16 text-white lg:py-24">
        <div className="section-shell">
          <nav className="mb-8 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-sm text-white/80" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Beranda</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="font-semibold text-white">Kontak Desa</span>
          </nav>
          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">Kontak {villageIdentity.governmentName}</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/75 md:text-lg">
            {villageIdentity.area}. Hubungi petugas desa untuk pertanyaan layanan, pengaduan, informasi kegiatan, dan bantuan penggunaan Portal Warga.
          </p>
          <div className="mt-6 inline-flex rounded-lg border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white/80">
            {villageIdentity.letterNumber}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 lg:py-20">
        <div className="section-shell grid grid-cols-1 gap-6 lg:grid-cols-4">
          {[
            { icon: MapPin, title: "Alamat Balai Desa", text: villageIdentity.address, href: `https://maps.google.com/?q=${mapsQuery}`, label: "Buka Peta" },
            { icon: Phone, title: "Telepon Kantor", text: villageIdentity.officePhone, href: villageIdentity.officePhoneHref, label: "Hubungi Kantor" },
            { icon: Phone, title: "WhatsApp Layanan", text: villageIdentity.whatsapp, href: villageIdentity.whatsappHref, label: "Chat WhatsApp" },
            { icon: Mail, title: "Email Resmi", text: villageIdentity.email, href: villageIdentity.emailHref, label: "Kirim Email" },
          ].map((item) => (
            <Card key={item.title} className="border-slate-200 bg-white card-hover">
              <CardContent className="p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-heading text-xl font-bold text-slate-900">{item.title}</h2>
                <p className="mt-2 min-h-12 text-sm leading-7 text-slate-600">{item.text}</p>
                <a href={item.href} className="mt-5 inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-white transition hover:bg-primary-dark">
                  {item.label}
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="section-shell grid grid-cols-1 gap-8 lg:grid-cols-[1fr_0.9fr]">
          <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="font-heading text-2xl font-bold text-slate-900">Kirim Pesan ke Petugas Desa</CardTitle>
              <CardDescription>Tulis pesan sekali, lalu teruskan ke kanal resmi desa yang paling nyaman.</CardDescription>
              </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name" className="font-bold text-slate-700">Nama Lengkap</Label>
                    <Input id="contact-name" className="h-11 rounded-lg" value={name} onChange={(event) => setName(event.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-info" className="font-bold text-slate-700">Nomor HP / Email</Label>
                    <Input id="contact-info" className="h-11 rounded-lg" value={contact} onChange={(event) => setContact(event.target.value)} required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-message" className="font-bold text-slate-700">Pesan</Label>
                  <textarea
                    id="contact-message"
                    className="min-h-36 w-full rounded-lg border border-slate-200 p-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Tuliskan kebutuhan atau pertanyaan Anda..."
                    required
                  />
                </div>

                {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700" aria-live="polite">{error}</p>}
                {status && (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-3 text-sm font-semibold text-emerald-700" aria-live="polite">
                    <p className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      {status}
                    </p>
                    {preparedMessage && (
                      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                        <a
                          href={`${villageIdentity.whatsappHref}?text=${encodeURIComponent(preparedMessage)}`}
                          className="inline-flex h-10 items-center justify-center rounded-lg bg-emerald-600 px-4 text-sm font-bold text-white transition hover:bg-emerald-700"
                        >
                          Lanjut WhatsApp
                        </a>
                        <a
                          href={`${villageIdentity.emailHref}?subject=${encodeURIComponent("Pesan warga untuk Pemerintah Desa Datar")}&body=${encodeURIComponent(preparedMessage)}`}
                          className="inline-flex h-10 items-center justify-center rounded-lg border border-emerald-200 bg-white px-4 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50"
                        >
                          Lanjut Email
                        </a>
                      </div>
                    )}
                  </div>
                )}

                <Button type="submit" className="h-12 rounded-lg bg-primary px-6 font-bold text-white hover:bg-primary-dark" disabled={submitting}>
                  {submitting ? "Mengirim..." : "Kirim Pesan"}
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
            <div className="h-full min-h-[420px]">
              <iframe
                title={`Lokasi ${villageIdentity.governmentName}`}
                src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
                className="h-full min-h-[420px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-surface py-14">
        <div className="section-shell grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="border-slate-200 bg-white">
            <CardHeader>
              <CardTitle className="font-heading text-2xl font-bold text-slate-900">Jam Layanan Aktual</CardTitle>
              <CardDescription>{serviceHoursShort}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="divide-y divide-slate-100">
                {serviceHours.map((item) => (
                  <li key={item.day} className="flex items-center justify-between gap-4 py-3">
                    <span className="font-semibold text-slate-700">{item.day}</span>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${item.time === "Tutup" ? "bg-red-50 text-red-700" : "bg-green-50 text-green-700"}`}>
                      {item.time}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card className="border-slate-200 bg-white">
            <CardHeader>
              <CardTitle className="font-heading text-2xl font-bold text-slate-900">Identitas Surat & Pelayanan</CardTitle>
              <CardDescription>Informasi administrasi yang digunakan pada layanan resmi desa.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                ["Pemerintah", villageIdentity.governmentName],
                ["Wilayah", villageIdentity.area],
                ["Nomor Surat", villageIdentity.letterNumber],
                ["Kontak", `${villageIdentity.officePhone} / ${villageIdentity.whatsapp}`],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p>
                  <p className="mt-1 text-sm font-semibold leading-6 text-slate-800">{value}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
