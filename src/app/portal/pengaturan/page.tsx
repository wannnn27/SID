"use client";

import { useEffect, useState } from "react";
import { Bell, CheckCircle2, Lock, Mail, Smartphone } from "lucide-react";
import { Button } from "@/frontend/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/frontend/components/ui/card";

const settings = [
  { id: "whatsapp", title: "Notifikasi WhatsApp", description: "Terima status layanan dan pengumuman penting.", icon: Smartphone },
  { id: "email", title: "Notifikasi Email", description: "Kirim salinan informasi layanan ke email warga.", icon: Mail },
  { id: "security", title: "Peringatan Keamanan", description: "Dapatkan peringatan saat ada perubahan akun.", icon: Lock },
];

export default function PengaturanPortalPage() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    whatsapp: true,
    email: false,
    security: true,
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const stored = window.localStorage.getItem("wedatar.portal.preferences");
      if (!stored) return;

      try {
        setEnabled(JSON.parse(stored) as Record<string, boolean>);
      } catch {
        window.localStorage.removeItem("wedatar.portal.preferences");
      }
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const savePreferences = () => {
    window.localStorage.setItem("wedatar.portal.preferences", JSON.stringify(enabled));
    setMessage("Pengaturan portal tersimpan di perangkat ini.");
    window.setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-heading font-bold text-slate-900 tracking-tight">Pengaturan Portal</h1>
        <p className="text-slate-500 mt-1">Atur preferensi notifikasi dan keamanan akun warga.</p>
      </div>

      {message && (
        <p className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700" aria-live="polite">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          {message}
        </p>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {settings.map((item) => (
          <Card key={item.id} className="border-slate-200/60 bg-white shadow-sm">
            <CardHeader>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" />
              </div>
              <CardTitle className="font-heading text-lg font-bold text-slate-900">{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <button
                type="button"
                onClick={() => setEnabled((value) => ({ ...value, [item.id]: !value[item.id] }))}
                className={`flex h-11 w-full items-center justify-between rounded-xl px-4 text-sm font-bold transition ${
                  enabled[item.id] ? "bg-primary text-white" : "bg-slate-100 text-slate-600"
                }`}
                aria-pressed={enabled[item.id]}
              >
                <span>{enabled[item.id] ? "Aktif" : "Nonaktif"}</span>
                <Bell className="h-4 w-4" />
              </button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-slate-200/60 bg-white shadow-sm">
        <CardContent className="p-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-heading text-xl font-bold text-slate-900">Simpan preferensi</h2>
            <p className="mt-1 text-sm text-slate-500">Preferensi ini mengatur cara portal menampilkan dan mengingat notifikasi warga.</p>
          </div>
          <Button
            className="rounded-xl bg-primary px-6 font-bold text-white hover:bg-primary-dark"
            onClick={savePreferences}
          >
            Simpan Pengaturan
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
