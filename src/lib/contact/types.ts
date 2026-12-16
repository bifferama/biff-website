export type ContactReason = "booking" | "press" | "general";

export interface ContactInput {
  name: string;
  email: string;
  message: string;
  reason: ContactReason;
  page?: string;
}

export interface ContactRecord extends ContactInput {
  id: string;
  createdAt: string;
}

/**
 * Plug in email delivery later by implementing this interface.
 * The default adapter stores the message and does not send it anywhere.
 */
export interface ContactProvider {
  readonly id: string;
  save(input: ContactInput): Promise<ContactRecord>;
  list(): Promise<ContactRecord[]>;
}
