import { NextRequest } from "next/server";
import { jsonError, jsonOk } from "@/backend/http/responses";
import { getSessionUser, safeUser } from "@/backend/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const session = await getSessionUser(request);
  if (!session) {
    return jsonError("Sesi tidak ditemukan.", 401);
  }

  return jsonOk({ user: safeUser(session.user) });
}
