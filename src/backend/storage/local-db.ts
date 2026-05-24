import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { hashValue } from "@/backend/auth/crypto";
import type { BackendApplication, BackendDb, BackendUser } from "@/backend/types";
import { applicationHistory } from "@/shared/data/portal";

export const storageDir = path.join(process.cwd(), "storage");
export const uploadDir = path.join(storageDir, "uploads");

const dbPath = path.join(storageDir, "app-db.json");

async function ensureStorage() {
  await mkdir(uploadDir, { recursive: true });
}

function createSeedDb(): BackendDb {
  const users: BackendUser[] = [
    {
      id: "usr-warga-adi",
      role: "warga",
      name: "Adi Arwan Syah",
      identifier: "730212000000001",
      email: "adi.arwan.syah@email.com",
      nik: "730212000000001",
      phone: "0812-3456-7890",
      address: "Dusun Tanetang RT 001/RW 002",
      passwordHash: hashValue("warga2026"),
    },
    {
      id: "usr-admin-operator",
      role: "admin",
      name: "Operator Pelayanan",
      identifier: "operator",
      email: "operator@datar.desa.id",
      position: "Kasi Pelayanan",
      passwordHash: hashValue("pemdes2026"),
    },
  ];

  const applications: BackendApplication[] = applicationHistory.map((item) => ({
    ...item,
    ownerUserId: "usr-warga-adi",
    submittedAt: item.date,
  }));

  return {
    version: 1,
    users,
    sessions: [],
    applications,
  };
}

export async function readDb(): Promise<BackendDb> {
  await ensureStorage();

  try {
    const raw = await readFile(dbPath, "utf8");
    return JSON.parse(raw) as BackendDb;
  } catch {
    const seed = createSeedDb();
    await writeDb(seed);
    return seed;
  }
}

export async function writeDb(db: BackendDb) {
  await ensureStorage();
  await writeFile(dbPath, `${JSON.stringify(db, null, 2)}\n`, "utf8");
}
