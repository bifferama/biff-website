import { applyPronouns } from "./pronouns";

/**
 * One-line pitch for the top of the EPK.
 * Built only from facts already in the bios: independent, Nashville, pop/R&B, keys, the joy-and-pain line.
 */
export const pitch =
  "Independent pop, soul, and R&B singer-songwriter and keys player in Nashville, making emotionally honest songs about the joy and pain of being alive.";

/**
 * About 50 words. Composed for bookers from the EPK opening and the confirmed Band Jaren credit.
 * Pronoun tokens follow src/data/pronouns.ts.
 */
const shortBioTemplate =
  "B!FF is an independent pop, soul, and R&B singer-songwriter and keys player based in Nashville, Tennessee, originally from California. {{Subject}} blends soulful vocals, emotionally honest songwriting, and genre-bending production into songs about the joy and pain of being alive. {{Subject}} also plays keys and sings backing vocals on tour with The Band Jaren.";

/**
 * Third-person long bio from the old EPK, with spelling and casing cleaned up.
 * The unconfirmed Instagram view count is omitted on purpose. See stats.ts.
 */
const longBioTemplate = [
  "A small town girl with big dreams to inspire — B!FF is a pop R&B singer-songwriter exploring the human condition through the art of sound. B!FF blends soulful vocals, emotionally honest songwriting, and genre-bending production to create music that explores the joy and pain of being alive.",
  "After spending several years writing with veterans, veteran spouses, and the children of veterans, B!FF has gained a deeper understanding of the true impact music has on the human soul. “I always knew music was powerful, but to actually witness someone’s life changing or even being saved because of music...makes me convinced that storytelling is the medicine we all need to survive life’s greatest challenges.”",
  "B!FF continues to build {{possessive}} career as an independent artist, multi-instrumentalist, and songwriter with the decision to quit {{possessive}} full-time job as of April 2026 and pursue {{possessive}} dream wholeheartedly. {{Subject}} plans to release several singles, including Father’s Daughter (September 2026). “This is just the beginning and I cannot wait to see what my music can do in the world.”",
];

/** First-person bio from the website mockup, kept in the artist’s wording. */
export const aboutParagraphs = [
  "Hi I'm B!ff, a pop rnb singer/songwriter originally from California, now based in Nashville, TN exploring the human condition through the art of sound. I create music that explores the joy and pain of being alive, and I like to have the honest, sometimes uncomfortable conversations modern music tends to ignore.",
  "After spending years working for a veteran nonprofit where my job was to write songs with veterans to help them heal, I gained a deeper understanding of the true impact music has when we’re able to tell the truth. I always knew music was powerful, but to actually witness someone’s life changing or even being saved because of music...makes me convinced that storytelling is the medicine we all need to survive life’s greatest challenges.",
  "With the decision to quit my full time job as of April 2026 (in this economy 😅) I am committed to building my career as an independent artist, multi-instrumentalist, and songwriter as long as time will allow. When I’m not focused on my own artist career, you can also find me on the road playing keys and bgvs for my sweet friends – “The Band Jaren.”",
  "I’m just getting started, and I hope you will come along for the journey. Let’s grow, experience, and heal together.",
];

export const signature = "B!ff";

/** Brand line for the homepage and the about pull-quote. */
export const artistStatement =
  "I make bright, maximalist music with a soft heart. It isn't afraid of the dark, but it doesn't live there, and it asks the deep questions and then invites you to answer them with me.";

export const heroLede = "I make bright, maximalist music with a soft heart.";

/** Playful contact copy from the website mockup. */
export const contactLines = [
  "Want to meet me in real life for some reason?",
  "Booking inquiries, press requests, weddings, baptisms, funerals — I do it all baby! Let’s chat and make it happen.",
];

/** Direct tone for venue and press readers. No personal email or phone. */
export const bookingIntro =
  "For venues, press, and booking, use the contact form. Instagram, TikTok, and YouTube (@bifferama) are confirmed. A public booking email and phone number are not confirmed for this page.";

export const shortBio = applyPronouns(shortBioTemplate);

export const longBio = longBioTemplate.map((paragraph) => applyPronouns(paragraph));
