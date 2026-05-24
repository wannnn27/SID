import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ClientLayoutWrapper } from "@/frontend/components/layout/ClientLayoutWrapper";

// Heading font: Plus Jakarta Sans — modern, professional, geometric
const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

// Body font: Inter — the gold standard for UI/product design
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Desa Datar Warungpring Pemalang — Portal Pemerintah Desa",
    template: "%s | Desa Datar",
  },
  description:
    "Portal resmi Pemerintah Desa Datar, Kecamatan Warungpring, Kabupaten Pemalang, Jawa Tengah. Akses layanan administrasi, informasi desa, transparansi anggaran, dan pengumuman resmi secara digital.",
  keywords: ["desa datar", "warungpring", "pemalang", "pemerintah desa", "layanan warga", "portal desa", "e-government"],
  authors: [{ name: "Pemerintah Desa Datar" }],
  creator: "Pemerintah Desa Datar",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://datar.desa.id",
    siteName: "Desa Datar",
    title: "Desa Datar Warungpring Pemalang — Portal Pemerintah Desa",
    description: "Portal resmi Pemerintah Desa Datar, Kecamatan Warungpring, Kabupaten Pemalang untuk layanan publik digital.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans antialiased bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-primary focus:shadow-lg"
        >
          Lewati ke konten utama
        </a>
        <ClientLayoutWrapper>
          {children}
        </ClientLayoutWrapper>
      </body>
    </html>
  );
}
