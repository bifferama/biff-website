const ALLOWED_NEXT = new Set(["/", "/contact", "/epk", "/music", "/about", "/shows", "/merch"]);

export function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  return origin === new URL(request.url).origin;
}

export function safeNext(value: unknown): string {
  if (typeof value === "string" && ALLOWED_NEXT.has(value)) return value;
  return "/contact";
}

export function wantsJson(request: Request): boolean {
  const accept = request.headers.get("accept") ?? "";
  const type = request.headers.get("content-type") ?? "";
  return accept.includes("application/json") || type.includes("application/json");
}

export function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

export function clientResult(
  request: Request,
  ok: boolean,
  message: string,
  nextPath: string,
  form: string,
  status = ok ? 200 : 400,
): Response {
  if (wantsJson(request)) return json({ ok, message }, status);
  const url = new URL(safeNext(nextPath), request.url);
  if (ok) url.searchParams.set("sent", form);
  else {
    url.searchParams.set("error", message);
    url.searchParams.set("form", form);
  }
  url.hash = form === "list" ? "list" : "contact-form";
  return Response.redirect(url, 303);
}

export function exportAuthorized(request: Request): boolean {
  const token = process.env.EXPORT_TOKEN;
  if (!token) return false;
  return request.headers.get("authorization") === `Bearer ${token}`;
}

export async function readBody(request: Request): Promise<Record<string, unknown>> {
  const type = request.headers.get("content-type") ?? "";
  if (type.includes("application/json")) {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object") return {};
    return parsed as Record<string, unknown>;
  }
  const form = await request.formData();
  const fields: Record<string, unknown> = {};
  for (const [key, value] of form.entries()) {
    if (typeof value === "string") fields[key] = value;
  }
  return fields;
}
