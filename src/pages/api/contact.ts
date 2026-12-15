import type { APIRoute } from "astro";
import { getContactProvider, type ContactReason } from "../../lib/contact";
import { clientResult, json, readBody, sameOrigin } from "../../lib/http";
import { cleanEmail, cleanLine, cleanText } from "../../lib/text";

export const prerender = false;

const reasons = new Set<ContactReason>(["booking", "press", "general"]);

export const POST: APIRoute = async ({ request }) => {
  if (!sameOrigin(request)) return json({ ok: false, message: "server" }, 403);

  let body: Record<string, unknown>;
  try {
    body = await readBody(request);
  } catch {
    return clientResult(request, false, "server", "/contact", "contact", 400);
  }

  const next = typeof body.next === "string" ? body.next : "/contact";
  const fax = cleanLine(body.fax, 200);
  if (fax) return clientResult(request, true, "contact", next, "contact");

  const name = cleanLine(body.name, 120);
  const email = cleanEmail(body.email);
  const message = cleanText(body.message, 5000);
  const reasonRaw = cleanLine(body.reason, 20);
  const reason: ContactReason = reasons.has(reasonRaw as ContactReason)
    ? (reasonRaw as ContactReason)
    : "general";
  const page = cleanLine(body.page, 80);

  if (!name || !message) return clientResult(request, false, "required", next, "contact", 400);
  if (!email) return clientResult(request, false, "email", next, "contact", 400);
  if (typeof body.message === "string" && body.message.length > 5000) {
    return clientResult(request, false, "large", next, "contact", 413);
  }

  try {
    await getContactProvider().save({ name, email, message, reason, page: page || undefined });
  } catch (error) {
    console.error("contact save failed", error instanceof Error ? error.name : "error");
    return clientResult(request, false, "server", next, "contact", 500);
  }

  return clientResult(request, true, "contact", next, "contact");
};
