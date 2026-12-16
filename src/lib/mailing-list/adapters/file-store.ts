import { appendJsonl, dataFile, readJsonl } from "../../store/jsonl-file";
import type { MailingListProvider, SignupInput, SignupRecord } from "../types";

const file = () => dataFile("mailing-list.jsonl");

export const fileStoreProvider: MailingListProvider = {
  id: "file",
  async subscribe(input: SignupInput): Promise<SignupRecord> {
    const record: SignupRecord = {
      ...input,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    await appendJsonl(file(), record);
    return record;
  },
  list(): Promise<SignupRecord[]> {
    return readJsonl<SignupRecord>(file());
  },
};
