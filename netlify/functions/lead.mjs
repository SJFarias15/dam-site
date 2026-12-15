// Receives intake submissions from start.html and posts them to Slack.
// The webhook URL lives in the SLACK_WEBHOOK_URL environment variable
// (Netlify > Project configuration > Environment variables), never in code.

const ALLOWED = ["https://dambizconsulting.com", "https://www.dambizconsulting.com"];

function text(p) {
  const needs = Array.isArray(p.needs) ? p.needs.join(", ") : String(p.needs || "");
  return [
    p.international ? "*New INTERNATIONAL lead from the DAM intake form* :earth_americas:" : "*New lead from the DAM intake form*",
    `*Name:* ${p.name}`, `*Email:* ${p.email}`, `*Phone:* ${p.phone}`,
    `*Needs:* ${needs}`, `*Revenue:* ${p.revenue}`, `*Budget:* ${p.budget}`,
    p.notes ? `*Notes:* ${p.notes}` : null,
    p.page ? `_${p.page}_` : null,
  ].filter(Boolean).join("\n");
}

const clean = (v, n = 500) => String(v ?? "").replace(/[\u0000-\u001f]/g, " ").slice(0, n).trim();

export default async (req) => {
  const origin = req.headers.get("origin") || "";
  const cors = {
    "Access-Control-Allow-Origin": ALLOWED.includes(origin) ? origin : ALLOWED[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405, headers: cors });

  const hook = process.env.SLACK_WEBHOOK_URL;
  if (!hook) return new Response(JSON.stringify({ ok: false, error: "not_configured" }), { status: 500, headers: { ...cors, "Content-Type": "application/json" } });

  let body;
  try { body = await req.json(); } catch { return new Response(JSON.stringify({ ok: false, error: "bad_json" }), { status: 400, headers: { ...cors, "Content-Type": "application/json" } }); }

  const p = {
    name: clean(body.name, 120), email: clean(body.email, 200), phone: clean(body.phone, 40),
    notes: clean(body.notes, 2000), needs: (Array.isArray(body.needs) ? body.needs : []).map((x) => clean(x, 80)).slice(0, 10),
    revenue: clean(body.revenue, 40), budget: clean(body.budget, 40), international: !!body.international, page: clean(body.page, 300),
  };
  if (!p.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) {
    return new Response(JSON.stringify({ ok: false, error: "invalid" }), { status: 400, headers: { ...cors, "Content-Type": "application/json" } });
  }

  const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: text(p) }) });
  const ok = r.ok;
  return new Response(JSON.stringify({ ok }), { status: ok ? 200 : 502, headers: { ...cors, "Content-Type": "application/json" } });
};

export const config = { path: "/api/lead" };
