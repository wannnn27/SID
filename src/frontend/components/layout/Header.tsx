"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/frontend/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/frontend/components/ui/sheet";
import { useState } from "react";
import { OfficialSeal } from "@/frontend/components/layout/OfficialSeal";
import { serviceHoursShort, villageIdentity } from "@/shared/data/village";

const navigation = [
  { name: "Beranda", href: "/" },
  { name: "Profil Desa", href: "/profil" },
  { name: "Layanan", href: "/layanan" },
  { name: "Informasi", href: "/informasi" },
  { name: "Transparansi", href: "/transparansi" },
  { name: "Kontak", href: "/kontak" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="hidden border-b border-slate-100 bg-slate-50/80 text-xs text-slate-600 lg:block">
        <div className="section-shell flex h-9 items-center justify-between">
          <div className="flex items-center gap-3">
            <span>{villageIdentity.area}</span>
            <span className="text-slate-300">|</span>
            <a href={villageIdentity.officePhoneHref} className="hover:text-primary">
              {villageIdentity.officePhone}
            </a>
            <span className="text-slate-300">|</span>
            <span>{villageIdentity.letterNumber}</span>
          </div>
          <span className="font-medium text-slate-500">Jam layanan: {serviceHoursShort}</span>
        </div>
      </div>

      <div className="section-shell flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 group focus-ring rounded-lg"
          aria-label="Beranda Desa Datar"
        >
          <OfficialSeal size="md" />
          <div className="flex flex-col leading-none">
            <span className="font-heading text-base font-bold tracking-tight text-slate-900">
              {villageIdentity.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.12em] text-slate-400 font-medium mt-0.5">
              {villageIdentity.regency}
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
          {navigation.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 focus-ring ${
                  isActive
                    ? "text-primary bg-primary/10"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.name}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            render={<Link href="/login" />}
            nativeButton={false}
            size="sm"
            className="hidden h-9 rounded-lg bg-primary px-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-primary-dark hover:shadow-md sm:inline-flex"
          >
            Portal Warga
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  className="h-9 rounded-lg px-3 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 md:hidden"
                  aria-label="Buka menu navigasi"
                >
                  Menu
                </Button>
              }
            />
            <SheetContent side="right" className="w-[290px] border-l border-slate-200 p-0">
              <SheetTitle className="sr-only">Menu Navigasi</SheetTitle>

              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b border-slate-100">
                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5"
                  >
                    <OfficialSeal size="sm" />
                    <div className="leading-tight">
                      <span className="block font-heading font-bold text-slate-900">{villageIdentity.name}</span>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">{villageIdentity.district}</span>
                    </div>
                  </Link>
                  <button
                    onClick={() => setOpen(false)}
                    className="h-8 rounded-lg px-3 text-sm font-semibold text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700"
                    aria-label="Tutup menu"
                  >
                    Tutup
                  </button>
                </div>

                <nav className="flex flex-col p-3 gap-0.5 flex-1" aria-label="Navigasi mobile">
                  {navigation.map((item) => {
                    const isActive =
                      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={`flex items-center px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                          isActive
                            ? "bg-primary/10 text-primary font-semibold"
                            : "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
                        }`}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                </nav>

                <div className="p-4 border-t border-slate-100">
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center w-full bg-primary hover:bg-primary-dark text-white font-semibold h-11 rounded-xl transition-colors duration-200 text-sm"
                  >
                    Portal Warga
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
