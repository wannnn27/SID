"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  FileText, 
  History, 
  User, 
  LogOut, 
  Bell, 
  Search, 
  Menu,
  Settings
} from "lucide-react";
import { useEffect, useState } from "react";
import { Avatar, AvatarFallback } from "@/frontend/components/ui/avatar";
import { OfficialSeal } from "@/frontend/components/layout/OfficialSeal";
import { villageIdentity } from "@/shared/data/village";

const sidebarLinks = [
  { name: "Dashboard", href: "/portal", icon: LayoutDashboard },
  { name: "Layanan Saya", href: "/portal/layanan", icon: FileText },
  { name: "Riwayat", href: "/portal/riwayat", icon: History },
  { name: "Profil", href: "/portal/profil", icon: User },
  { name: "Pengaturan", href: "/portal/pengaturan", icon: Settings },
];

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [checkingSession, setCheckingSession] = useState(true);
  const [citizenName, setCitizenName] = useState("Adi Arwan Syah");

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void (async () => {
        const response = await fetch("/api/auth/me", { cache: "no-store" });
        if (!response.ok) {
          router.replace("/login");
          return;
        }

        const payload = await response.json();
        const user = payload.data?.user;
        if (user?.role !== "warga") {
          router.replace("/login");
          return;
        }

        setCitizenName(user.name ?? "Warga Desa");
        setCheckingSession(false);
      })();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [router]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/login");
  };

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchTerm.trim().toLowerCase();
    if (!query) return;

    if (query.includes("riwayat") || query.includes("status") || query.includes("tiket")) {
      router.push("/portal/riwayat");
      return;
    }

    if (query.includes("profil") || query.includes("akun")) {
      router.push("/portal/profil");
      return;
    }

    if (query.includes("pengaturan") || query.includes("notifikasi")) {
      router.push("/portal/pengaturan");
      return;
    }

    router.push("/portal/layanan");
  };

  if (checkingSession) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <OfficialSeal size="lg" className="mx-auto" />
          <p className="mt-4 text-sm font-bold text-slate-700">Memeriksa sesi warga...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="p-6 border-b border-slate-100">
            <Link href="/" className="flex items-center gap-3">
              <OfficialSeal size="md" />
              <div className="flex flex-col leading-none">
                <span className="font-heading font-bold text-slate-900 text-lg">Portal Warga</span>
                <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-1">{villageIdentity.name}</span>
              </div>
            </Link>
            <p className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold leading-5 text-slate-500">
              {villageIdentity.district}, {villageIdentity.regency}
            </p>
          </div>

          {/* Sidebar Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {sidebarLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 group
                    ${isActive 
                      ? "bg-primary text-white shadow-lg shadow-primary/20" 
                      : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"}
                  `}
                >
                  <link.icon className={`h-5 w-5 ${isActive ? "text-white" : "text-slate-400 group-hover:text-primary"} transition-colors`} />
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-slate-100">
            <button type="button" onClick={handleLogout} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-rose-500 transition-all duration-200 hover:bg-rose-50 group">
              <LogOut className="h-5 w-5 text-rose-400 group-hover:text-rose-500" />
              Keluar Sesi
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Buka menu portal"
            >
              <Menu className="h-6 w-6" />
            </button>
            <form
              className="hidden md:flex items-center gap-3 bg-slate-100 px-4 py-2 rounded-xl border border-slate-200 w-96 group focus-within:ring-2 focus-within:ring-primary/20 focus-within:bg-white transition-all"
              onSubmit={handleSearch}
            >
              <Search className="h-4 w-4 text-slate-400" />
              <label htmlFor="portal-search" className="sr-only">Cari layanan atau dokumen portal</label>
              <input 
                id="portal-search"
                type="text" 
                placeholder="Cari layanan atau dokumen..." 
                className="bg-transparent border-0 text-sm w-full focus:ring-0 placeholder:text-slate-400"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </form>
          </div>

          <div className="flex items-center gap-3 md:gap-5">
            {/* Notifications */}
            <Link href="/informasi" className="relative p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors" aria-label="Buka informasi terbaru">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2.5 w-2.5 bg-rose-500 border-2 border-white rounded-full"></span>
            </Link>

            <div className="h-10 w-px bg-slate-200 hidden sm:block"></div>

            {/* User Profile */}
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex flex-col items-end text-right">
                <span className="text-sm font-bold text-slate-900">{citizenName}</span>
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Warga Dusun Tanetang</span>
              </div>
              <Avatar className="h-10 w-10 ring-2 ring-slate-100">
                <AvatarFallback>AAS</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-10">
          {children}
        </main>
      </div>
    </div>
  );
}
