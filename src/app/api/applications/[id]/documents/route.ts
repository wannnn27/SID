import { NextRequest } from "next/server";
import { attachDocument, getApplicationForUser } from "@/backend/applications/repository";
import { getSessionUser } from "@/backend/auth/session";
import { jsonError, jsonOk } from "@/backend/http/responses";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Params = Promise<{ id: string }>;

const allowedTypes = new Set(["image/jpeg", "image/png", "application/pdf"]);
const maxSize = 2 * 1024 * 1024;

export async function POST(request: NextRequest, context: { params: Params }) {
  const session = await getSessionUser(request);
  if (!session) {
    return jsonError("Anda harus login terlebih dahulu.", 401);
  }

  const { id } = await context.params;
  const application = await getApplicationForUser(id, session.user);
  if (!application) {
    return jsonError("Pengajuan tidak ditemukan.", 404);
  }

  const formData = await request.formData();
  const file = formData.get("file");
  const documentName = String(formData.get("documentName") ?? "");

  if (!(file instanceof File)) {
    return jsonError("File dokumen wajib diunggah.", 400);
  }

  if (!documentName.trim()) {
    return jsonError("Nama dokumen wajib diisi.", 400);
  }

  if (!allowedTypes.has(file.type)) {
    return jsonError("Format dokumen harus JPG, PNG, atau PDF.", 400);
  }

  if (file.size > maxSize) {
    return jsonError("Ukuran dokumen maksimal 2MB.", 400);
  }

  const updated = await attachDocument(id, { file, documentName });
  if (!updated) {
    return jsonError("Pengajuan tidak ditemukan.", 404);
  }

  return jsonOk({ application: updated }, { status: 201 });
}
