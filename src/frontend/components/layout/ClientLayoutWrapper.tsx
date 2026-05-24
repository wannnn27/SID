"use client";

import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Define routes that should NOT have the global Header and Footer
  const isAppShell = pathname.startsWith("/portal") || pathname.startsWith("/admin") || pathname.startsWith("/login");

  if (isAppShell) {
    return (
      <main className="flex-1" id="main-content">
        {children}
      </main>
    );
  }

  return (
    <>
      <Header />
      <main className="flex-1" id="main-content">
        {children}
      </main>
      <Footer />
    </>
  );
}
