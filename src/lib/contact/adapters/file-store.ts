import { appendJsonl, dataFile, readJsonl } from "../../store/jsonl-file";
import type { ContactInput, ContactProvider, ContactRecord } from "../types";

const file = () => dataFile("contact.jsonl");

export const fileStoreProvider: ContactProvider = {
  id: "file",
  async save(input: ContactInput): Promise<ContactRecord> {
    const record: ContactRecord = {
      ...input,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    await appendJsonl(file(), record);
    return record;
  },
  list(): Promise<ContactRecord[]> {
    return readJsonl<ContactRecord>(file());
  },
};
