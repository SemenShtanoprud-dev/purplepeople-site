import { NextResponse } from "next/server";

// Receives the "Здійсни мрію" form. Delivery targets are configured through env vars (see .env.example):
//   TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID  -> message in a Telegram chat
//   LEAD_WEBHOOK_URL                       -> JSON POST (WordPress endpoint, Make, Zapier, CRM …)
// In production the request FAILS when nothing is configured, so a lead is never silently lost.

const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v: unknown, max: number) =>
  (typeof v === "string" ? v : "").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (tooMany(ip)) return NextResponse.json({ error: "too_many" }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_json" }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field, people never see it.
  if (clean(body.website, 50)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 80);
  const phone = clean(body.phone, 32);
  const service = clean(body.service, 120);
  const digits = phone.replace(/\D/g, "");
  if (name.length < 2 || digits.length < 10 || digits.length > 15) {
    return NextResponse.json({ error: "invalid" }, { status: 422 });
  }

  const lead = { name, phone, service, source: "site: Здійснити мрію", createdAt: new Date().toISOString() };
  const text = `🎤 Нова заявка — безкоштовне прослуховування\nІм'я: ${name}\nТелефон: ${phone}\nНапрямок: ${service || "—"}`;

  const jobs: Promise<Response>[] = [];
  const { TELEGRAM_BOT_TOKEN: tgToken, TELEGRAM_CHAT_ID: tgChat, LEAD_WEBHOOK_URL: hook } = process.env;
  if (tgToken && tgChat) {
    jobs.push(
      fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: tgChat, text }),
      }),
    );
  }
  if (hook) {
    jobs.push(
      fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) }),
    );
  }

  if (jobs.length === 0) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[lead — dev only, nothing configured to deliver it]", lead);
      return NextResponse.json({ ok: true, delivered: false });
    }
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const results = await Promise.allSettled(jobs);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value.ok);
  return delivered
    ? NextResponse.json({ ok: true, delivered: true })
    : NextResponse.json({ error: "delivery_failed" }, { status: 502 });
}
