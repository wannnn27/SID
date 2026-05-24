import { NextRequest } from "next/server";
import { createApplication, listApplicationsForUser } from "@/backend/applications/repository";
import { getSessionUser } from "@/backend/auth/session";
import { jsonError, jsonOk } from "@/backend/http/responses";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const session = await getSessionUser(request);
  if (!session) {
    return jsonError("Anda harus login terlebih dahulu.", 401);
  }

  const applications = await listApplicationsForUser(session.user);
  return jsonOk({ applications });
}

export async function POST(request: NextRequest) {
  const session = await getSessionUser(request);
  if (!session) {
    return jsonError("Anda harus login terlebih dahulu.", 401);
  }

  if (session.user.role !== "warga") {
    return jsonError("Hanya warga yang dapat membuat pengajuan.", 403);
  }

  const body = await request.json().catch(() => null) as {
    serviceId?: string;
    type?: string;
    purpose?: string;
    desc?: string;
    documents?: string[];
  } | null;

  if (!body?.type || !body.purpose || !body.desc) {
    return jsonError("Jenis layanan, keperluan, dan uraian wajib diisi.", 400);
  }

  const application = await createApplication({
    user: session.user,
    serviceId: body.serviceId,
    type: body.type,
    purpose: body.purpose,
    desc: body.desc,
    documents: body.documents ?? [],
  });

  return jsonOk({ application }, { status: 201 });
}
