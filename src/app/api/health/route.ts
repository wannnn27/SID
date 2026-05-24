import { jsonOk } from "@/backend/http/responses";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return jsonOk({
    status: "ok",
    service: "backend-desa-datar",
    timestamp: new Date().toISOString(),
  });
}
