export type ApplicationStatus = "Selesai" | "Diproses" | "Ditolak";

export type ApplicationDocument = {
  name: string;
  status: "Valid" | "Perlu Cek" | "Kurang";
  fileName?: string;
  fileUrl?: string;
  mimeType?: string;
  size?: number;
  uploadedAt?: string;
};

export type ApplicationNote = {
  author: string;
  time: string;
  message: string;
};

export type PortalApplication = {
  id: string;
  type: string;
  date: string;
  updatedAt: string;
  status: ApplicationStatus;
  applicantName: string;
  applicantNik: string;
  applicantAddress: string;
  applicantPhone: string;
  desc: string;
  purpose: string;
  verifier: string;
  verifierRole: string;
  nextAction: string;
  documents: ApplicationDocument[];
  notes: ApplicationNote[];
  color: string;
  progress: number;
};

export const applicationHistory: PortalApplication[] = [
  {
    id: "SRT-001",
    type: "Surat Pengantar KTP",
    date: "14 Mei 2026",
    updatedAt: "14 Mei 2026, 13.20 WIB",
    status: "Selesai",
    applicantName: "Adi Arwan Syah",
    applicantNik: "730212000000001",
    applicantAddress: "Dusun Tanetang RT 001/RW 002",
    applicantPhone: "0812-3456-7890",
    desc: "Permohonan pengantar KTP baru karena rusak.",
    purpose: "Penggantian KTP rusak",
    verifier: "Laura Listiani, S.E.",
    verifierRole: "Kasi Pelayanan",
    nextAction: "Dokumen dapat diunduh atau diambil di kantor desa.",
    documents: [
      { name: "Foto KK", status: "Valid" },
      { name: "KTP lama", status: "Valid" },
      { name: "Surat pengantar RT/RW", status: "Valid" },
    ],
    notes: [
      { author: "Laura Listiani, S.E.", time: "14 Mei 2026, 13.20 WIB", message: "Dokumen lengkap dan surat pengantar KTP telah selesai." },
    ],
    color: "bg-emerald-100 text-emerald-700",
    progress: 100,
  },
  {
    id: "SRT-002",
    type: "Surat Keterangan Domisili",
    date: "12 Mei 2026",
    updatedAt: "17 Mei 2026, 09.15 WIB",
    status: "Diproses",
    applicantName: "Adi Arwan Syah",
    applicantNik: "730212000000001",
    applicantAddress: "Dusun Tanetang RT 001/RW 002",
    applicantPhone: "0812-3456-7890",
    desc: "Keperluan pembukaan rekening bank.",
    purpose: "Pembukaan rekening bank",
    verifier: "Andi Adhryana",
    verifierRole: "Kaur Tata Usaha & Umum",
    nextAction: "Menunggu verifikasi alamat oleh petugas desa.",
    documents: [
      { name: "Foto KTP", status: "Valid" },
      { name: "Foto KK", status: "Valid" },
      { name: "Surat pengantar RT/RW", status: "Perlu Cek" },
    ],
    notes: [
      { author: "Sistem", time: "12 Mei 2026, 08.30 WIB", message: "Pengajuan diterima melalui Portal Warga." },
      { author: "Andi Adhryana", time: "17 Mei 2026, 09.15 WIB", message: "Alamat sedang diverifikasi dengan data dusun dan RT/RW." },
    ],
    color: "bg-amber-100 text-amber-700",
    progress: 62,
  },
  {
    id: "SRT-003",
    type: "Surat Keterangan Usaha",
    date: "10 Mei 2026",
    updatedAt: "11 Mei 2026, 10.40 WIB",
    status: "Selesai",
    applicantName: "Adi Arwan Syah",
    applicantNik: "730212000000001",
    applicantAddress: "Dusun Tanetang RT 001/RW 002",
    applicantPhone: "0812-3456-7890",
    desc: "Pengajuan pinjaman KUR BRI.",
    purpose: "Pengajuan pinjaman KUR",
    verifier: "Masnadi",
    verifierRole: "Kaur Keuangan",
    nextAction: "Dokumen telah selesai dan siap digunakan.",
    documents: [
      { name: "Foto KTP", status: "Valid" },
      { name: "Foto usaha", status: "Valid" },
      { name: "Surat pengantar RT/RW", status: "Valid" },
    ],
    notes: [
      { author: "Masnadi", time: "11 Mei 2026, 10.40 WIB", message: "Usaha warga terverifikasi dan surat keterangan usaha selesai." },
    ],
    color: "bg-emerald-100 text-emerald-700",
    progress: 100,
  },
  {
    id: "SRT-004",
    type: "Surat Pindah",
    date: "05 Mei 2026",
    updatedAt: "06 Mei 2026, 14.05 WIB",
    status: "Ditolak",
    applicantName: "Adi Arwan Syah",
    applicantNik: "730212000000001",
    applicantAddress: "Dusun Tanetang RT 001/RW 002",
    applicantPhone: "0812-3456-7890",
    desc: "Pindah ke Kabupaten Sleman.",
    purpose: "Pindah domisili",
    verifier: "Suparman",
    verifierRole: "Kasi Pemerintahan",
    nextAction: "Lengkapi surat pengantar RT/RW sebelum mengajukan ulang.",
    documents: [
      { name: "Foto KTP", status: "Valid" },
      { name: "Foto KK", status: "Valid" },
      { name: "Surat pengantar RT/RW", status: "Kurang" },
    ],
    notes: [
      { author: "Suparman", time: "06 Mei 2026, 14.05 WIB", message: "Surat pengantar RT/RW belum dilampirkan. Warga diminta mengajukan ulang setelah lengkap." },
    ],
    color: "bg-rose-100 text-rose-700",
    progress: 38,
  },
  {
    id: "SRT-005",
    type: "Surat Keterangan Tidak Mampu",
    date: "20 April 2026",
    updatedAt: "21 April 2026, 11.30 WIB",
    status: "Selesai",
    applicantName: "Adi Arwan Syah",
    applicantNik: "730212000000001",
    applicantAddress: "Dusun Tanetang RT 001/RW 002",
    applicantPhone: "0812-3456-7890",
    desc: "Keringanan biaya rumah sakit.",
    purpose: "Administrasi rumah sakit",
    verifier: "Nisma Te'ne",
    verifierRole: "Kasi Kesejahteraan",
    nextAction: "Dokumen telah selesai dan siap digunakan.",
    documents: [
      { name: "Foto KTP", status: "Valid" },
      { name: "Foto KK", status: "Valid" },
      { name: "Surat pengantar RT/RW", status: "Valid" },
      { name: "Foto rumah", status: "Valid" },
    ],
    notes: [
      { author: "Nisma Te'ne", time: "21 April 2026, 11.30 WIB", message: "Berkas lengkap dan SKTM telah selesai." },
    ],
    color: "bg-emerald-100 text-emerald-700",
    progress: 100,
  },
  {
    id: "SRT-006",
    type: "Surat Pengantar Nikah",
    date: "15 April 2026",
    updatedAt: "16 April 2026, 08.55 WIB",
    status: "Selesai",
    applicantName: "Adi Arwan Syah",
    applicantNik: "730212000000001",
    applicantAddress: "Dusun Tanetang RT 001/RW 002",
    applicantPhone: "0812-3456-7890",
    desc: "Persyaratan KUA.",
    purpose: "Persyaratan nikah",
    verifier: "Muhadi",
    verifierRole: "PLT Sekretaris Desa",
    nextAction: "Dokumen telah selesai dan siap digunakan.",
    documents: [
      { name: "Foto KTP", status: "Valid" },
      { name: "Foto KK", status: "Valid" },
      { name: "Surat pengantar RT/RW", status: "Valid" },
    ],
    notes: [
      { author: "Muhadi", time: "16 April 2026, 08.55 WIB", message: "Surat pengantar nikah telah selesai dan dapat digunakan untuk KUA." },
    ],
    color: "bg-emerald-100 text-emerald-700",
    progress: 100,
  },
];

export const serviceTimeline = [
  { title: "Pengajuan Diterima", description: "Form dan lampiran masuk ke loket digital desa." },
  { title: "Verifikasi Berkas", description: "Petugas memeriksa kesesuaian data dan dokumen pendukung." },
  { title: "Validasi Perangkat Desa", description: "Perangkat desa memvalidasi data warga dan tujuan surat." },
  { title: "Dokumen Disiapkan", description: "Surat dicetak atau disiapkan untuk unduhan digital." },
  { title: "Selesai", description: "Warga menerima dokumen resmi dari Pemerintah Desa Datar." },
];

export const portalOfficers = [
  { name: "Laura Listiani, S.E.", role: "Kasi Pelayanan", scope: "Layanan administrasi dan pengambilan dokumen" },
  { name: "Andi Adhryana", role: "Kaur Tata Usaha & Umum", scope: "Verifikasi identitas dan kelengkapan berkas" },
  { name: "Suparman", role: "Kasi Pemerintahan", scope: "Validasi domisili, pindah, dan data kependudukan" },
];
