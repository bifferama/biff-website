import { fileStoreProvider } from "./adapters/file-store";
import type { MailingListProvider } from "./types";

export type { MailingListProvider, SignupInput, SignupRecord } from "./types";

/**
 * MAILING_LIST_PROVIDER=file (default) writes JSONL and contacts nobody else.
 * To plug in a service, add an adapter and a branch here. Do not import a
 * third-party SDK from the default path.
 */
export function getMailingListProvider(): MailingListProvider {
  const id = process.env.MAILING_LIST_PROVIDER ?? "file";
  if (id === "file") return fileStoreProvider;
  throw new Error(
    `Unknown MAILING_LIST_PROVIDER "${id}". Use "file", or add an adapter in src/lib/mailing-list/adapters and register it in src/lib/mailing-list/index.ts.`,
  );
}
