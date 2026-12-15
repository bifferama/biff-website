/**
 * Change this one value to update third-person pronouns across the site.
 * Supported: "she/her" | "he/him" | "they/them".
 * The default matches the wording already used in the EPK bio.
 * First-person copy (the About bio) does not use this setting.
 */
export const pronounSet = "she/her" as "she/her" | "he/him" | "they/them";

export interface PronounForms {
  subject: string;
  object: string;
  possessive: string;
  reflexive: string;
}

const table: Record<typeof pronounSet, PronounForms> = {
  "she/her": {
    subject: "she",
    object: "her",
    possessive: "her",
    reflexive: "herself",
  },
  "he/him": {
    subject: "he",
    object: "him",
    possessive: "his",
    reflexive: "himself",
  },
  "they/them": {
    subject: "they",
    object: "them",
    possessive: "their",
    reflexive: "themselves",
  },
};

export const pronouns: PronounForms = table[pronounSet];

function cap(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/** Replace {{subject}}, {{Subject}}, {{object}}, {{possessive}}, {{Possessive}}, {{reflexive}}. */
export function applyPronouns(text: string, forms: PronounForms = pronouns): string {
  return text
    .replaceAll("{{Subject}}", cap(forms.subject))
    .replaceAll("{{subject}}", forms.subject)
    .replaceAll("{{Object}}", cap(forms.object))
    .replaceAll("{{object}}", forms.object)
    .replaceAll("{{Possessive}}", cap(forms.possessive))
    .replaceAll("{{possessive}}", forms.possessive)
    .replaceAll("{{Reflexive}}", cap(forms.reflexive))
    .replaceAll("{{reflexive}}", forms.reflexive);
}
