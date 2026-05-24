import { NextRequest } from "next/server";
import { getApplicationForUser, updateApplication } from "@/backend/applications/repository";
import { getSessionUser } from "@/backend/auth/session";
import { jsonError, jsonOk } from "@/backend/http/responses";
import type { BackendApplication } from "@/backend/types";
import type { ApplicationDocument, ApplicationStatus } from "@/shared/data/portal";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Params = Promise<{ id: string }>;

export async function GET(request: NextRequest, context: { params: Params }) {
  const session = await getSessionUser(request);
  if (!session) {
    return jsonError("Anda harus login terlebih dahulu.", 401);
  }

  const { id } = await context.params;
  const application = await getApplicationForUser(id, session.user);
  if (!application) {
    return jsonError("Pengajuan tidak ditemukan.", 404);
  }

  return jsonOk({ application });
}

export async function PATCH(request: NextRequest, context: { params: Params }) {
  const session = await getSessionUser(request);
  if (!session) {
    return jsonError("Anda harus login terlebih dahulu.", 401);
  }

  if (session.user.role !== "admin") {
    return jsonError("Hanya admin yang dapat memperbarui pengajuan.", 403);
  }

  const body = await request.json().catch(() => null) as Partial<Pick<BackendApplication, "nextAction">> & {
    status?: ApplicationStatus;
    verifier?: string;
    documents?: ApplicationDocument[];
    note?: string;
  } | null;

  if (!body) {
    return jsonError("Payload tidak valid.", 400);
  }

  const { id } = await context.params;
  const application = await updateApplication(id, {
    status: body.status,
    verifier: body.verifier,
    documents: body.documents,
    note: body.note,
    nextAction: body.nextAction,
    actorName: session.user.name,
  });

  if (!application) {
    return jsonError("Pengajuan tidak ditemukan.", 404);
  }

  return jsonOk({ application });
}
