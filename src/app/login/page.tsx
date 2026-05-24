"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Eye, EyeOff, LogIn, ShieldCheck } from "lucide-react";
import { Button } from "@/frontend/components/ui/button";
import { Input } from "@/frontend/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/frontend/components/ui/card";
import { Label } from "@/frontend/components/ui/label";
import { OfficialSeal } from "@/frontend/components/layout/OfficialSeal";
import { villageIdentity } from "@/shared/data/village";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [nik, setNik] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    const normalizedNik = nik.replace(/\D/g, "");

    if (normalizedNik.length !== 16) {
      setError("NIK harus terdiri dari 16 digit angka.");
      return;
    }

    if (password.length < 6) {
      setError("Kata sandi minimal 6 karakter.");
      return;
    }

    setError("");
    setIsLoading(true);

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: "warga", identifier: normalizedNik, password }),
    });
    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      setIsLoading(false);
      setError(payload?.error ?? "Login warga gagal.");
      return;
    }

    window.setTimeout(() => {
      router.push("/portal");
    }, 300);
  };

  return (
    <div className="min-h-screen bg-surface">
      <div className="section-shell grid min-h-screen grid-cols-1 gap-10 py-8 lg:grid-cols-[1fr_440px] lg:items-center">
        <section className="hidden lg:block">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-dark">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Beranda
          </Link>
          <div className="mt-16 max-w-2xl">
            <OfficialSeal size="lg" className="mb-6" />
            <h1 className="font-heading text-5xl font-bold leading-tight tracking-tight text-slate-900">Portal Warga {villageIdentity.name}</h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Masuk ke kanal layanan resmi {villageIdentity.governmentName}, {villageIdentity.district}, untuk mengajukan layanan dan memantau status permohonan.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {["Data warga terlindungi", "Status layanan tercatat", "Akses cepat dari ponsel", "Bantuan petugas tersedia"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-700">
                  <ShieldCheck className="h-5 w-5 text-success" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="flex flex-col items-center justify-center">
          <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-dark lg:hidden">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Beranda
          </Link>

          <Card className="w-full max-w-md border-slate-200 bg-white shadow-lg">
            <CardHeader className="text-center">
              <OfficialSeal size="lg" className="mx-auto mb-3" />
              <CardTitle className="font-heading text-2xl font-bold text-slate-900">Masuk Portal Warga</CardTitle>
              <CardDescription>Gunakan NIK dan kata sandi yang telah terdaftar.</CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="nik" className="text-sm font-bold text-slate-700">NIK</Label>
                  <Input
                    id="nik"
                    inputMode="numeric"
                    maxLength={16}
                    placeholder="Masukkan 16 digit NIK"
                    className="h-12 rounded-lg border-slate-200"
                    value={nik}
                    onChange={(event) => setNik(event.target.value.replace(/\D/g, ""))}
                    required
                    aria-invalid={Boolean(error && nik.replace(/\D/g, "").length !== 16)}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-sm font-bold text-slate-700">Kata Sandi</Label>
                    <Link href="/kontak?topik=lupa-sandi" className="text-xs font-bold text-primary hover:underline">Lupa Sandi?</Link>
                  </div>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Masukkan kata sandi"
                      className="h-12 rounded-lg border-slate-200 pr-10"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      required
                      aria-invalid={Boolean(error && password.length < 6)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                      aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700" aria-live="polite">
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  className="h-12 w-full rounded-lg bg-primary font-bold text-white hover:bg-primary-dark"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      Memproses...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <LogIn className="h-4 w-4" />
                      Masuk ke Portal
                    </span>
                  )}
                </Button>
              </form>
            </CardContent>

            <CardFooter className="justify-center border-t border-slate-100 bg-slate-50">
              <p className="text-center text-sm text-slate-500">
                Belum memiliki akses portal? Hubungi petugas desa melalui halaman kontak resmi.
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
