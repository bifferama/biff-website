import { fileStoreProvider } from "./adapters/file-store";
import type { ContactProvider } from "./types";

export type { ContactInput, ContactProvider, ContactReason, ContactRecord } from "./types";

/**
 * CONTACT_PROVIDER=file (default) writes JSONL and does not email anyone.
 */
export function getContactProvider(): ContactProvider {
  const id = process.env.CONTACT_PROVIDER ?? "file";
  if (id === "file") return fileStoreProvider;
  throw new Error(
    `Unknown CONTACT_PROVIDER "${id}". Use "file", or add an adapter in src/lib/contact/adapters and register it in src/lib/contact/index.ts.`,
  );
}
