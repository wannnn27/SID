import { NextRequest, NextResponse } from "next/server";
import { deleteSession, expiredCookieOptions, SESSION_COOKIE } from "@/backend/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  await deleteSession(token);

  const response = NextResponse.json({ ok: true, data: { loggedOut: true } });
  response.cookies.set(SESSION_COOKIE, "", expiredCookieOptions());
  return response;
}
