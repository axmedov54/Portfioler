import { NextResponse, type NextRequest } from "next/server";
import { parseContact, type ContactResponse } from "@/lib/contact";
import { deliver } from "@/lib/delivery";
import { isRateLimited } from "@/lib/rate-limit";

const MAX_BODY = 20_000;

function reply(body: ContactResponse, status: number) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return reply({ ok: false, error: "validation" }, 403);

  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply({ ok: false, error: "validation" }, 413);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return reply({ ok: false, error: "validation" }, 400);
  }

  // Hidden field that people never see. Bots that fill it get a normal-looking answer.
  if (typeof body.website === "string" && body.website !== "") return reply({ ok: true }, 200);

  const { data, invalid } = parseContact(body);
  if (invalid.length > 0) return reply({ ok: false, error: "validation", fields: invalid }, 422);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) return reply({ ok: false, error: "rate_limited" }, 429);

  const outcome = await deliver(data);
  if (outcome === "not_configured") return reply({ ok: false, error: "not_configured" }, 503);
  if (outcome === "failed") return reply({ ok: false, error: "delivery_failed" }, 502);
  return reply({ ok: true }, 200);
}
