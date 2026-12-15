export const formErrors: Record<string, string> = {
  email: "Enter a valid email address.",
  required: "Please fill in the required fields.",
  consent: "Check the box to join the list.",
  server: "Something went wrong saving that. Try again in a moment.",
  large: "That was too long to save.",
};

export const formThanks: Record<string, string> = {
  contact:
    "Got it. Your message is saved for B!FF. It is not forwarded to an outside inbox.",
  list: "You’re on the list. This signup stays in the site’s own store and is not sent to another service.",
};

export function errorText(code: string | null): string {
  if (!code) return formErrors.server;
  return formErrors[code] ?? formErrors.server;
}
