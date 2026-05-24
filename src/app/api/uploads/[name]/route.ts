import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest } from "next/server";
import { getSessionUser } from "@/backend/auth/session";
import { jsonError } from "@/backend/http/responses";
import { uploadDir } from "@/backend/storage/local-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Params = Promise<{ name: string }>;

export async function GET(request: NextRequest, context: { params: Params }) {
  const session = await getSessionUser(request);
  if (!session) {
    return jsonError("Anda harus login terlebih dahulu.", 401);
  }

  const { name } = await context.params;
  const safeName = name.replace(/[^a-zA-Z0-9._-]/g, "");
  if (!safeName || safeName !== name) {
    return jsonError("Nama file tidak valid.", 400);
  }

  const filePath = path.join(uploadDir, safeName);
  const file = await readFile(filePath).catch(() => null);
  if (!file) {
    return jsonError("File tidak ditemukan.", 404);
  }

  return new Response(file, {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `inline; filename="${safeName}"`,
    },
  });
}
