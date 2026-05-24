"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, ShieldCheck } from "lucide-react";
import { Button } from "@/frontend/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/frontend/components/ui/card";
import { Input } from "@/frontend/components/ui/input";
import { Label } from "@/frontend/components/ui/label";
import { OfficialSeal } from "@/frontend/components/layout/OfficialSeal";
import { villageIdentity } from "@/shared/data/village";

export default function AdminLoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const timeoutId = window.setTimeout(async () => {
      const response = await fetch("/api/auth/me", { cache: "no-store" });
      if (!response.ok) return;
      const payload = await response.json();
      if (payload.data?.user?.role === "admin") {
        router.replace("/admin");
      }
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [router]);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();

    if (identifier.trim().length < 4) {
      setError("Masukkan username atau email operator yang valid.");
      return;
    }

    if (password.length < 6) {
      setError("Kata sandi admin minimal 6 karakter.");
      return;
    }

    setError("");
    setLoading(true);

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: "admin", identifier, password }),
    });
    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      setLoading(false);
      setError(payload?.error ?? "Login admin gagal.");
      return;
    }

    window.setTimeout(() => {
      router.replace("/admin");
    }, 300);
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="section-shell grid min-h-screen grid-cols-1 gap-10 py-8 lg:grid-cols-[1fr_440px] lg:items-center">
        <section className="hidden text-white lg:block">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-white/75 hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Website Publik
          </Link>
          <div className="mt-16 max-w-2xl">
            <OfficialSeal size="lg" className="mb-6 ring-white/20" />
            <p className="text-xs font-bold uppercase tracking-widest text-accent">Akses Internal Perangkat Desa</p>
            <h1 className="mt-4 font-heading text-5xl font-bold leading-tight tracking-tight">
              Login Admin {villageIdentity.name}
            </h1>
            <p className="mt-5 text-lg leading-8 text-white/70">
              Area ini khusus operator dan perangkat desa untuk memverifikasi pengajuan warga,
              mengelola status dokumen, serta memberi catatan tindak lanjut.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {["Tiket layanan warga", "Verifikasi dokumen", "Catatan tindak lanjut", "Audit operator"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-4 text-sm font-semibold text-white/80">
                  <ShieldCheck className="h-5 w-5 text-accent" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="flex flex-col items-center justify-center">
          <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-white/75 hover:text-white lg:hidden">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Website Publik
          </Link>

          <Card className="w-full max-w-md border-slate-200 bg-white shadow-xl">
            <CardHeader className="text-center">
              <OfficialSeal size="lg" className="mx-auto mb-3" />
              <CardTitle className="font-heading text-2xl font-bold text-slate-900">Masuk Admin Desa</CardTitle>
              <CardDescription>Gunakan akun operator yang diberikan oleh pengelola sistem.</CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="admin-identifier" className="text-sm font-bold text-slate-700">
                    Username / Email Operator
                  </Label>
                  <Input
                    id="admin-identifier"
                    value={identifier}
                    onChange={(event) => setIdentifier(event.target.value)}
                    className="h-12 rounded-lg border-slate-200"
                    placeholder="Masukkan akun operator"
                    autoComplete="username"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="admin-password" className="text-sm font-bold text-slate-700">
                    Kata Sandi Admin
                  </Label>
                  <div className="relative">
                    <Input
                      id="admin-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      className="h-12 rounded-lg border-slate-200 pr-10"
                      placeholder="Masukkan kata sandi"
                      autoComplete="current-password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                      aria-label={showPassword ? "Sembunyikan sandi operator" : "Tampilkan sandi operator"}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700" aria-live="polite">
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  className="h-12 w-full rounded-lg bg-primary font-bold text-white hover:bg-primary-dark"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Memeriksa...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <LockKeyhole className="h-4 w-4" />
                      Masuk ke Admin
                    </span>
                  )}
                </Button>

                <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold leading-5 text-amber-800">
                  Akses admin hanya untuk perangkat desa yang memiliki mandat pengelolaan layanan.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
