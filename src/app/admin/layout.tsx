"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Bell,
  ClipboardList,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/frontend/components/ui/avatar";
import { OfficialSeal } from "@/frontend/components/layout/OfficialSeal";
import { villageIdentity } from "@/shared/data/village";

const adminLinks = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Pengajuan Warga", href: "/admin/pengajuan", icon: ClipboardList },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [checkingSession, setCheckingSession] = useState(pathname !== "/admin/login");
  const [adminName, setAdminName] = useState("Operator Pelayanan");
  const [adminPosition, setAdminPosition] = useState("Kasi Pelayanan");
  const [adminSearch, setAdminSearch] = useState("");
  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      void (async () => {
        const response = await fetch("/api/auth/me", { cache: "no-store" });
        if (!response.ok) {
          router.replace("/admin/login");
          return;
        }

        const payload = await response.json();
        const user = payload.data?.user;
        if (user?.role !== "admin") {
          router.replace("/admin/login");
          return;
        }

        setAdminName(user.name ?? "Operator Pelayanan");
        setAdminPosition(user.position ?? "Operator Desa");
        setCheckingSession(false);
      })();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [isLoginPage, router]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/admin/login");
  };

  const handleAdminSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = adminSearch.trim();
    if (!query) return;

    router.push(`/admin/pengajuan?cari=${encodeURIComponent(query)}`);
  };

  if (isLoginPage) {
    return children;
  }

  if (checkingSession) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <OfficialSeal size="lg" className="mx-auto" />
          <p className="mt-4 text-sm font-bold text-slate-700">Memeriksa sesi admin...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-slate-900/45 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Tutup menu admin"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="border-b border-slate-100 p-5">
            <div className="flex items-start justify-between gap-3">
              <Link href="/admin" className="flex items-center gap-3" onClick={() => setSidebarOpen(false)}>
                <OfficialSeal size="md" />
                <div>
                  <p className="font-heading text-lg font-bold leading-tight text-slate-900">Admin Desa</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">{villageIdentity.name}</p>
                </div>
              </Link>
              <button
                type="button"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 lg:hidden"
                onClick={() => setSidebarOpen(false)}
                aria-label="Tutup navigasi admin"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Wilayah Kerja</p>
              <p className="mt-1 text-sm font-semibold leading-6 text-slate-700">
                {villageIdentity.district}, {villageIdentity.regency}
              </p>
            </div>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto p-4" aria-label="Navigasi admin">
            {adminLinks.map((link) => {
              const active = link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-bold transition ${
                    active ? "bg-primary text-white shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  <link.icon className="h-5 w-5" />
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-slate-100 p-4">
            <Link
              href="/"
              className="mb-2 flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <Home className="h-5 w-5" />
              Website Publik
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-bold text-rose-600 transition hover:bg-rose-50"
            >
              <LogOut className="h-5 w-5" />
              Keluar Admin
            </button>
          </div>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-72">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur md:px-8">
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label="Buka navigasi admin"
            >
              <Menu className="h-5 w-5" />
            </button>
            <form className="hidden w-[420px] items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 md:flex" onSubmit={handleAdminSearch}>
              <Search className="h-4 w-4 text-slate-400" />
              <label htmlFor="admin-global-search" className="sr-only">Cari tiket, NIK, atau layanan</label>
              <input
                id="admin-global-search"
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                placeholder="Cari tiket, NIK, atau layanan..."
                value={adminSearch}
                onChange={(event) => setAdminSearch(event.target.value)}
              />
            </form>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/admin/pengajuan" className="relative flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100" aria-label="Notifikasi pengajuan">
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-rose-500" />
            </Link>
            <div className="hidden items-end text-right sm:flex sm:flex-col">
              <p className="text-sm font-bold text-slate-900">{adminName}</p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{adminPosition}</p>
            </div>
            <Avatar className="h-10 w-10 ring-2 ring-slate-100">
              <AvatarFallback>
                <Users className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
          </div>
        </header>

        <main id="main-content" className="p-4 md:p-8">
          <div className="mb-6 flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-800">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            Admin melihat pengajuan sebagai tiket layanan: data warga, tujuan, dokumen, petugas, status, dan catatan.
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
