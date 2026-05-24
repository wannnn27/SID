import type { NextRequest } from "next/server";
import { createOpaqueToken, createRecordId, hashValue } from "@/backend/auth/crypto";
import { readDb, writeDb } from "@/backend/storage/local-db";
import type { BackendUser, PublicUser, SessionContext, UserRole } from "@/backend/types";
import { addHoursIso, nowIso } from "@/backend/utils/dates";

export const SESSION_COOKIE = "desa_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 8;

export function safeUser(user: BackendUser): PublicUser {
  const safe: Partial<BackendUser> = { ...user };
  delete safe.passwordHash;
  return safe as PublicUser;
}

export async function authenticate(role: UserRole, identifier: string, password: string) {
  const db = await readDb();
  const normalized = identifier.trim().toLowerCase();
  const user = db.users.find((item) => {
    const candidates = [item.identifier, item.email, item.nik]
      .filter(Boolean)
      .map((value) => String(value).toLowerCase());

    return item.role === role && candidates.includes(normalized);
  });

  if (!user || user.passwordHash !== hashValue(password)) {
    return null;
  }

  const token = createOpaqueToken();
  const session = {
    id: createRecordId(),
    tokenHash: hashValue(token),
    userId: user.id,
    createdAt: nowIso(),
    expiresAt: addHoursIso(8),
  };

  db.sessions = db.sessions
    .filter((item) => new Date(item.expiresAt).getTime() > Date.now())
    .filter((item) => item.userId !== user.id);
  db.sessions.push(session);
  await writeDb(db);

  return { token, user: safeUser(user) };
}

export async function getSessionUser(request: NextRequest): Promise<SessionContext | null> {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const db = await readDb();
  const tokenHash = hashValue(token);
  const session = db.sessions.find((item) => item.tokenHash === tokenHash);

  if (!session || new Date(session.expiresAt).getTime() <= Date.now()) {
    return null;
  }

  const user = db.users.find((item) => item.id === session.userId);
  if (!user) return null;

  return { user, session, db };
}

export async function deleteSession(token?: string) {
  if (!token) return;

  const db = await readDb();
  const tokenHash = hashValue(token);
  db.sessions = db.sessions.filter((item) => item.tokenHash !== tokenHash);
  await writeDb(db);
}

export function requireRole(session: Awaited<ReturnType<typeof getSessionUser>>, role: UserRole) {
  if (!session || session.user.role !== role) return null;
  return session;
}

export function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}

export function expiredCookieOptions() {
  return {
    ...cookieOptions(),
    maxAge: 0,
  };
}
