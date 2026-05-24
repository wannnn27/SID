import { jsonOk } from "@/backend/http/responses";
import { services } from "@/shared/data/services";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return jsonOk({ services });
}
