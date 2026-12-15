export interface SignupInput {
  email: string;
  name?: string;
  source?: string;
  consent: true;
}

export interface SignupRecord extends SignupInput {
  id: string;
  createdAt: string;
}

/**
 * Plug in Kit, Buttondown, Mailchimp, or an SMS tool by implementing this
 * and registering it in src/lib/mailing-list/index.ts.
 * The default adapter must not call a third-party service.
 */
export interface MailingListProvider {
  readonly id: string;
  subscribe(input: SignupInput): Promise<SignupRecord>;
  list(): Promise<SignupRecord[]>;
}
