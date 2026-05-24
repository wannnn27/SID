import { writeFile } from "node:fs/promises";
import path from "node:path";
import { readDb, uploadDir, writeDb } from "@/backend/storage/local-db";
import type { BackendApplication, BackendUser } from "@/backend/types";
import { formatVillageDate, formatVillageDateTime, nowIso } from "@/backend/utils/dates";
import {
  portalOfficers,
  type ApplicationDocument,
  type ApplicationNote,
  type ApplicationStatus,
} from "@/shared/data/portal";

export async function listApplicationsForUser(user: BackendUser) {
  const db = await readDb();
  const applications = user.role === "admin"
    ? db.applications
    : db.applications.filter((item) => item.ownerUserId === user.id);

  return applications.sort((a, b) => b.id.localeCompare(a.id));
}

export async function getApplicationForUser(id: string, user: BackendUser) {
  const db = await readDb();
  const application = db.applications.find((item) => item.id === id);

  if (!application) return null;
  if (user.role !== "admin" && application.ownerUserId !== user.id) return null;

  return application;
}

export async function createApplication(input: {
  user: BackendUser;
  serviceId?: string;
  type: string;
  purpose: string;
  desc: string;
  documents: string[];
}) {
  const db = await readDb();
  const applicantCount = db.applications.length + 1;
  const id = `SRT-${String(applicantCount).padStart(3, "0")}`;
  const officer = portalOfficers[applicantCount % portalOfficers.length] ?? portalOfficers[0];
  const createdAt = nowIso();
  const documents: ApplicationDocument[] = input.documents.map((name) => ({ name, status: "Perlu Cek" }));

  const application: BackendApplication = {
    id,
    ownerUserId: input.user.id,
    serviceId: input.serviceId,
    type: input.type,
    date: formatVillageDate(),
    submittedAt: createdAt,
    updatedAt: formatVillageDateTime(),
    status: "Diproses",
    applicantName: input.user.name,
    applicantNik: input.user.nik ?? input.user.identifier,
    applicantAddress: input.user.address ?? "-",
    applicantPhone: input.user.phone ?? "-",
    desc: input.desc,
    purpose: input.purpose,
    verifier: officer.name,
    verifierRole: officer.role,
    nextAction: "Pengajuan baru diterima dan menunggu verifikasi dokumen oleh petugas desa.",
    documents,
    notes: [
      {
        author: "Sistem",
        time: "Baru saja",
        message: "Pengajuan diterima melalui Portal Warga.",
      },
    ],
    color: "bg-amber-100 text-amber-700",
    progress: 20,
  };

  db.applications.unshift(application);
  await writeDb(db);

  return application;
}

export async function updateApplication(id: string, input: {
  status?: ApplicationStatus;
  verifier?: string;
  documents?: ApplicationDocument[];
  note?: string;
  nextAction?: string;
  actorName: string;
}) {
  const db = await readDb();
  const index = db.applications.findIndex((item) => item.id === id);

  if (index === -1) return null;

  const current = db.applications[index];
  const officer = input.verifier
    ? portalOfficers.find((item) => item.name === input.verifier)
    : undefined;
  const notes: ApplicationNote[] = [...current.notes];

  if (input.note?.trim()) {
    notes.unshift({
      author: input.actorName,
      time: formatVillageDateTime(),
      message: input.note.trim(),
    });
  }

  const nextStatus = input.status ?? current.status;
  const next: BackendApplication = {
    ...current,
    status: nextStatus,
    verifier: officer?.name ?? input.verifier ?? current.verifier,
    verifierRole: officer?.role ?? current.verifierRole,
    documents: input.documents ?? current.documents,
    notes,
    nextAction: input.nextAction ?? current.nextAction,
    updatedAt: formatVillageDateTime(),
    color: getStatusColor(nextStatus),
    progress: getStatusProgress(nextStatus, current.progress),
  };

  db.applications[index] = next;
  await writeDb(db);

  return next;
}

export async function attachDocument(id: string, input: {
  file: File;
  documentName: string;
}) {
  const db = await readDb();
  const index = db.applications.findIndex((item) => item.id === id);

  if (index === -1) return null;

  const bytes = Buffer.from(await input.file.arrayBuffer());
  const safeName = input.file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  const storedName = `${id}-${Date.now()}-${safeName}`;
  const storedPath = path.join(uploadDir, storedName);
  await writeFile(storedPath, bytes);

  const application = db.applications[index];
  const document: ApplicationDocument = {
    name: input.documentName,
    status: "Perlu Cek",
    fileName: input.file.name,
    fileUrl: `/api/uploads/${storedName}`,
    mimeType: input.file.type,
    size: input.file.size,
    uploadedAt: nowIso(),
  };

  const existingIndex = application.documents.findIndex((item) => item.name === input.documentName);
  const documents = [...application.documents];

  if (existingIndex >= 0) {
    documents[existingIndex] = document;
  } else {
    documents.push(document);
  }

  db.applications[index] = {
    ...application,
    documents,
    updatedAt: formatVillageDateTime(),
  };
  await writeDb(db);

  return db.applications[index];
}

function getStatusColor(status: ApplicationStatus) {
  if (status === "Selesai") return "bg-emerald-100 text-emerald-700";
  if (status === "Ditolak") return "bg-rose-100 text-rose-700";
  return "bg-amber-100 text-amber-700";
}

function getStatusProgress(status: ApplicationStatus, currentProgress: number) {
  if (status === "Selesai") return 100;
  if (status === "Ditolak") return 38;
  return Math.max(currentProgress, 62);
}
