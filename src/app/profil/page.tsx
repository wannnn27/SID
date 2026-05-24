import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/frontend/components/ui/badge";
import { Card, CardContent } from "@/frontend/components/ui/card";
import { OfficialSeal } from "@/frontend/components/layout/OfficialSeal";
import { villageIdentity, villageOfficials } from "@/shared/data/village";

export const metadata = {
  title: "Profil Desa | Datar",
  description: "Sejarah, visi misi, wilayah, dan struktur organisasi Pemerintah Desa Datar.",
};

const missions = [
  {
    scope: "Layanan",
    title: "Pelayanan Publik",
    text: "Meningkatkan kualitas pelayanan publik melalui inovasi digitalisasi desa.",
    tone: "border-blue-200 bg-blue-50",
    accent: "bg-blue-600",
  },
  {
    scope: "Ekonomi",
    title: "Ekonomi Warga",
    text: "Mendorong pertumbuhan ekonomi kerakyatan berbasis potensi lokal dan UMKM.",
    tone: "border-emerald-200 bg-emerald-50",
    accent: "bg-emerald-600",
  },
  {
    scope: "SDM",
    title: "SDM Berkualitas",
    text: "Meningkatkan kualitas sumber daya manusia melalui pendidikan dan kesehatan.",
    tone: "border-indigo-200 bg-indigo-50",
    accent: "bg-indigo-600",
  },
  {
    scope: "Fisik",
    title: "Infrastruktur",
    text: "Membangun infrastruktur desa yang merata, berkualitas, dan ramah lingkungan.",
    tone: "border-amber-200 bg-amber-50",
    accent: "bg-amber-500",
  },
  {
    scope: "Budaya",
    title: "Budaya Gotong Royong",
    text: "Melestarikan nilai budaya dan semangat gotong royong masyarakat.",
    tone: "border-rose-200 bg-rose-50",
    accent: "bg-rose-600",
  },
  {
    scope: "Kelola",
    title: "Tata Kelola",
    text: "Mewujudkan tata kelola pemerintahan desa yang transparan dan akuntabel.",
    tone: "border-slate-200 bg-slate-50",
    accent: "bg-slate-600",
  },
];

const wilayah = [
  { label: "Dusun", value: "4" },
  { label: "RW / RT", value: "8 / 24" },
  { label: "Penduduk", value: "3.450" },
  { label: "Luas Wilayah", value: "1.250 Ha" },
];

const profileHighlights = [
  {
    label: "Karakter Wilayah",
    value: "Agraris dan permukiman warga",
  },
  {
    label: "Arah Layanan",
    value: "Administrasi mudah dan terdokumentasi",
  },
  {
    label: "Nilai Utama",
    value: "Gotong royong dan keterbukaan",
  },
];

const officialGroupTone = {
  Pimpinan: "border-primary/30 bg-primary/5 text-primary",
  Sekretariat: "border-blue-200 bg-blue-50 text-blue-700",
  "Kepala Seksi": "border-emerald-200 bg-emerald-50 text-emerald-700",
  "Kepala Urusan": "border-amber-200 bg-amber-50 text-amber-700",
  "Kepala Dusun": "border-slate-200 bg-slate-50 text-slate-700",
};

export default function ProfilPage() {
  const [villageHead, ...otherOfficials] = villageOfficials;

  return (
    <div className="flex flex-col bg-background">
      <section className="relative isolate overflow-hidden bg-primary-dark py-14 text-white lg:py-20">
        <Image
          src="/desa-datar-hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-10 object-cover opacity-35"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-dark via-primary-dark/90 to-primary-dark/55" />
        <div className="absolute inset-0 -z-10 official-pattern opacity-20" />

        <div className="section-shell relative">
          <nav className="mb-8 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-sm text-white/80 backdrop-blur" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Beranda</Link>
            <span className="text-white/50">/</span>
            <span className="font-semibold text-white">Profil Desa</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-4">
                <OfficialSeal size="lg" className="bg-white text-primary ring-white/25" />
                <div>
                  <Badge className="mb-2 border-white/20 bg-white/10 text-white">Profil Resmi Desa</Badge>
                  <p className="text-sm font-semibold text-white/85">{villageIdentity.area}</p>
                </div>
              </div>
              <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">Mengenal {villageIdentity.name}</h1>
              <p className="mt-5 max-w-3xl text-base leading-8 text-white/85 md:text-lg">
                Informasi tentang sejarah, arah pembangunan, wilayah, dan aparatur {villageIdentity.governmentName}
                yang bertugas melayani warga secara terbuka dan bertanggung jawab.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href="#sejarah" className="inline-flex h-11 items-center justify-center rounded-lg bg-accent px-5 text-sm font-bold text-primary-dark transition hover:bg-[#e2b332]">
                  Lihat Sejarah
                </a>
                <a href="#aparatur" className="inline-flex h-11 items-center justify-center rounded-lg border border-white/25 bg-white/10 px-5 text-sm font-bold text-white transition hover:bg-white/15">
                  Struktur Pemerintahan
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {wilayah.map((item) => (
                <div key={item.label} className="rounded-lg border border-white/15 bg-white/10 p-4 backdrop-blur">
                  <p className="font-heading text-2xl font-bold text-white">{item.value}</p>
                  <p className="mt-1 text-sm font-semibold text-white/75">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="sejarah" className="bg-white py-14 lg:py-20">
        <div className="section-shell grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative min-h-[360px] overflow-hidden rounded-lg border border-slate-200 shadow-sm lg:min-h-[520px]">
            <Image
              src="/desa-datar-hero.png"
              alt="Lingkungan permukiman dan jalan Desa Datar"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-5 text-white">
              <p className="text-sm font-bold">Ruang hidup warga Desa Datar</p>
              <p className="mt-1 text-sm leading-6 text-white/75">Pertanian, permukiman, dan pelayanan desa berada dalam satu lanskap yang saling terhubung.</p>
            </div>
          </div>
          <div>
            <p className="mb-4 inline-flex rounded-lg bg-primary/10 px-3 py-2 text-sm font-bold text-primary">Sejarah Desa</p>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-slate-900">Bertumbuh dari semangat agraris dan gotong royong</h2>
            <div className="mt-5 space-y-4 text-base leading-8 text-slate-700">
              <p>
                Desa Datar berawal dari permukiman para petani yang memanfaatkan kesuburan tanah di sekitar aliran sungai.
                Nama Datar merujuk pada pusat wilayah desa yang luas dan relatif rata, menjadi ruang hidup dan kegiatan
                masyarakat sejak masa lampau.
              </p>
              <p>
                Seiring waktu, Desa Datar berkembang menjadi desa mandiri yang tetap menjaga kearifan lokal. Pada tahun
                2026, pemerintah desa memperkuat pelayanan digital agar administrasi warga lebih mudah, transparan, dan
                terdokumentasi.
              </p>
            </div>
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {profileHighlights.map((item, index) => (
                <div key={item.label} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-bold text-primary">0{index + 1}</p>
                  <p className="mt-3 text-sm font-bold text-slate-900">{item.label}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="visi-misi" className="border-y border-slate-200 bg-[#F6F8F7] py-14 lg:py-20">
        <div className="section-shell">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
            <div className="rounded-lg bg-primary-dark p-6 text-white md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-200">Arah Pembangunan</p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight md:text-4xl">Visi & Misi</h2>
              <p className="mt-4 text-base leading-8 text-white/85">
                Arah kerja desa disusun dari satu visi utama dan enam misi yang berhubungan langsung dengan pelayanan, ekonomi, sumber daya manusia, infrastruktur, budaya, dan tata kelola.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/15 pt-5">
                {[
                  ["1", "Visi"],
                  ["6", "Misi"],
                  ["2026", "Arah kerja"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <p className="font-heading text-2xl font-bold text-white">{value}</p>
                    <p className="mt-1 text-xs font-semibold text-white/65">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-primary/20 bg-white p-6 shadow-sm md:p-8">
              <div className="mb-4">
                <p className="text-sm font-bold text-primary">Visi Desa</p>
                <p className="text-sm text-slate-500">Arah besar pembangunan desa</p>
              </div>
              <h3 className="font-heading text-3xl font-bold leading-tight text-primary-dark md:text-4xl">
                Terwujudnya Desa Datar yang mandiri, sejahtera, transparan, dan berbudaya berlandaskan gotong royong.
              </h3>
            </div>
          </div>

          <div className="mt-8 rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:p-6">
            <div className="mb-5 flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-bold text-primary">Peta Misi Desa</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">Setiap misi diberi nomor dan bidang agar warga lebih cepat memahami fokusnya.</p>
              </div>
              <p className="text-sm font-semibold text-slate-500">6 fokus kerja pemerintah desa</p>
            </div>

            <div className="relative">
              <div className="absolute left-4 top-6 hidden h-[calc(100%-3rem)] w-px bg-slate-200 md:block lg:left-1/2 lg:-translate-x-1/2" />
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {missions.map((mission, index) => (
              <div key={mission.title} className={`relative ${index % 2 === 1 ? "lg:pt-10" : ""}`}>
                <div className={`absolute left-0 top-6 hidden h-4 w-4 rounded-full border-4 border-white bg-primary shadow-sm md:block lg:left-auto ${index % 2 === 0 ? "lg:right-[-2rem]" : "lg:left-[-2rem]"}`} />
                <Card className={`border ${mission.tone} card-hover`}>
                  <CardContent className="p-5">
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <span className="font-heading text-3xl font-bold text-slate-900/20">0{index + 1}</span>
                      <span className={`h-2 flex-1 rounded-full ${mission.accent}`} />
                      <span className="rounded-md bg-white px-2 py-1 text-xs font-bold text-slate-700 shadow-sm">{mission.scope}</span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-slate-900">{mission.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-700">{mission.text}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="aparatur" className="bg-white py-14 lg:py-20">
        <div className="section-shell">
          <div className="mb-8 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_360px] lg:items-end">
            <div>
              <p className="section-label">Aparatur Desa</p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-900">Struktur Pemerintahan</h2>
              <p className="mt-3 max-w-3xl text-base leading-8 text-slate-600">
                Data perangkat desa resmi {villageIdentity.name}, {villageIdentity.district}, {villageIdentity.regency}. Setiap perangkat ditampilkan menurut fungsi agar warga lebih mudah menemukan penanggung jawab layanan.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="font-bold text-slate-900">Kantor Pemerintahan Desa</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{villageIdentity.area}</p>
            </div>
          </div>

          {villageHead && (
            <div className="mb-5 rounded-lg border border-primary/20 bg-primary/5 p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
                    KADES
                  </span>
                  <div>
                    <Badge className="mb-2 border-primary/20 bg-white text-primary">Pimpinan Desa</Badge>
                    <h3 className="font-heading text-xl font-bold text-slate-900">{villageHead.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-slate-600">{villageHead.position}</p>
                  </div>
                </div>
                <p className="max-w-md text-sm leading-7 text-slate-600">
                  Penanggung jawab utama arah kebijakan, pelayanan publik, dan koordinasi perangkat desa.
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherOfficials.map((person) => {
              const tone = officialGroupTone[person.group as keyof typeof officialGroupTone] ?? officialGroupTone["Kepala Dusun"];

              return (
                <Card key={`${person.position}-${person.name}`} className="border-slate-200 bg-white card-hover">
                  <CardContent className="flex h-full gap-4 p-5">
                    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border text-xs font-bold ${tone}`}>
                      {person.name.split(" ").slice(0, 2).map((part) => part[0]).join("")}
                    </span>
                    <div className="min-w-0">
                      <Badge variant="secondary" className="mb-2 bg-slate-100 text-slate-700">{person.group}</Badge>
                      <h3 className="font-heading text-base font-bold leading-snug text-slate-900">{person.name}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{person.position}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-primary-dark py-14 text-white lg:py-16">
        <div className="section-shell grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { number: "01", title: "Tata Kelola", text: "Administrasi desa disusun rapi dan dapat dipertanggungjawabkan." },
            { number: "02", title: "Pelayanan Warga", text: "Setiap layanan dibuat dengan alur yang mudah dipahami." },
            { number: "03", title: "Identitas Wilayah", text: "Informasi dusun dan kegiatan lokal ditampilkan sebagai identitas desa." },
          ].map((item) => (
            <div key={item.title} className="rounded-lg border border-white/15 bg-white/10 p-5">
              <p className="text-xs font-bold text-amber-200">{item.number}</p>
              <h3 className="mt-4 font-heading text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-white/80">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
