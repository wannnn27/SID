import { NextRequest, NextResponse } from "next/server";
import { authenticate, cookieOptions, SESSION_COOKIE } from "@/backend/auth/session";
import { jsonError } from "@/backend/http/responses";
import type { UserRole } from "@/backend/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null) as {
    role?: UserRole;
    identifier?: string;
    password?: string;
  } | null;

  if (!body?.role || !["admin", "warga"].includes(body.role)) {
    return jsonError("Role login tidak valid.", 400);
  }

  if (!body.identifier || !body.password) {
    return jsonError("Username/NIK dan kata sandi wajib diisi.", 400);
  }

  const result = await authenticate(body.role, body.identifier, body.password);
  if (!result) {
    return jsonError("Akun atau kata sandi tidak sesuai.", 401);
  }

  const response = NextResponse.json({ ok: true, data: { user: result.user } });
  response.cookies.set(SESSION_COOKIE, result.token, cookieOptions());
  return response;
}
