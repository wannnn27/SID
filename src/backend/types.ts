import type { PortalApplication } from "@/shared/data/portal";

export type UserRole = "warga" | "admin";

export type BackendUser = {
  id: string;
  role: UserRole;
  name: string;
  identifier: string;
  email?: string;
  nik?: string;
  phone?: string;
  address?: string;
  position?: string;
  passwordHash: string;
};

export type PublicUser = Omit<BackendUser, "passwordHash">;

export type BackendSession = {
  id: string;
  tokenHash: string;
  userId: string;
  createdAt: string;
  expiresAt: string;
};

export type BackendApplication = PortalApplication & {
  ownerUserId: string;
  serviceId?: string;
  submittedAt: string;
};

export type BackendDb = {
  version: number;
  users: BackendUser[];
  sessions: BackendSession[];
  applications: BackendApplication[];
};

export type SessionContext = {
  user: BackendUser;
  session: BackendSession;
  db: BackendDb;
};
