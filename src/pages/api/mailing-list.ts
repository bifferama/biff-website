import type { APIRoute } from "astro";
import { clientResult, json, readBody, sameOrigin } from "../../lib/http";
import { getMailingListProvider } from "../../lib/mailing-list";
import { cleanEmail, cleanLine } from "../../lib/text";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!sameOrigin(request)) return json({ ok: false, message: "server" }, 403);

  let body: Record<string, unknown>;
  try {
    body = await readBody(request);
  } catch {
    return clientResult(request, false, "server", "/contact", "list", 400);
  }

  const next = typeof body.next === "string" ? body.next : "/contact";
  const fax = cleanLine(body.fax, 200);
  if (fax) return clientResult(request, true, "list", next, "list");

  const email = cleanEmail(body.email);
  const name = cleanLine(body.name, 120);
  const source = cleanLine(body.source, 80);
  const consent = body.consent === "yes" || body.consent === true;

  if (!consent) return clientResult(request, false, "consent", next, "list", 400);
  if (!email) return clientResult(request, false, "email", next, "list", 400);

  try {
    await getMailingListProvider().subscribe({
      email,
      name: name || undefined,
      source: source || undefined,
      consent: true,
    });
  } catch (error) {
    console.error("mailing list save failed", error instanceof Error ? error.name : "error");
    return clientResult(request, false, "server", next, "list", 500);
  }

  return clientResult(request, true, "list", next, "list");
};
