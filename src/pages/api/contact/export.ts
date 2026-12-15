import type { APIRoute } from "astro";
import { getContactProvider } from "../../../lib/contact";
import { exportAuthorized, json } from "../../../lib/http";

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  if (!process.env.EXPORT_TOKEN) {
    return json(
      {
        ok: false,
        message:
          "HTTP export is off. Set EXPORT_TOKEN to enable it, or run npm run export:messages where the JSONL file is stored.",
      },
      403,
    );
  }
  if (!exportAuthorized(request)) return json({ ok: false, message: "unauthorized" }, 401);
  const rows = await getContactProvider().list();
  return json({ ok: true, count: rows.length, messages: rows });
};
