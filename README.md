# B!FF website and electronic press kit

Static site for **B!FF**, an independent pop, soul, and R&B singer-songwriter and keys player in Nashville. Home, music, shows, about, contact, and a booking press kit (EPK), plus a one-page print sheet.

The look follows the website mockup: full-width gradient bands, a blocky white **B!FF** wordmark with a pink shadow, and chunky display headings. The EPK uses that same system instead of the older all-blue one-sheet. There is no merch section.

Astro builds static pages and two serverless routes (mailing list and contact). It deploys on the Vercel free tier.

## Pages

| Path | What it is |
| --- | --- |
| `/` | Home, in the mockup’s section order, without merch |
| `/music` | Four singles, with streaming-link and embed slots |
| `/epk` | Press kit for venues and press |
| `/epk/print` | One-page sheet. Use the browser’s print dialog to save a PDF |
| `/epk/biff-epk.pdf` | The same sheet, already saved as a PDF |
| `/shows` | Upcoming dates, or an empty state |
| `/about` | First-person bio and influences |
| `/contact` | Booking form and mailing list |

## Develop

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:4321`.

```bash
npm run build
npm run preview
npm run check
```

`npm run check` confirms pronoun tokens render, and that private contact details from the old kit are not in the source or the build.

## Update content

Edit the files in `src/data/`. A content change is a one-file edit, then a rebuild.

| File | What to edit |
| --- | --- |
| `src/data/pronouns.ts` | The one pronoun value. See below. |
| `src/data/bios.ts` | Pitch, short bio, long bio, about bio, contact lines |
| `src/data/releases.ts` | Titles, dates, covers, streaming URLs, embed URLs |
| `src/data/shows.ts` | `upcomingShows` and `pastShows`. An empty list shows the empty state. |
| `src/data/stats.ts` | Set `value` and `asOf` (`YYYY-MM-DD`) when a number is confirmed |
| `src/data/quotes.ts` | Real press quotes only |
| `src/data/credits.ts` | Band Jaren and K-LOVE lines |
| `src/data/influences.ts` | Sound line and influence list |
| `src/data/rider.ts` | Confirmed rider lines. Move a gap into `riderConfirmed` only after it is real |
| `src/data/photos.ts` | Press photos, alt text, and the photographer credit |
| `src/data/videos.ts` | Titles plus embed and watch URLs |
| `src/data/placeholders.ts` | Wording of the dashed placeholder boxes |
| `src/data/site.ts` | Nav, confirmed social links, page titles and descriptions |

Streaming `embedUrl` values are accepted only when they are Spotify or YouTube embed URLs (`https://open.spotify.com/embed/...` or `https://www.youtube.com/embed/...`). Other URLs stay in the link list and are not placed in an iframe.

Show dates use `YYYY-MM-DD`. Ticket links belong in `url`.

### Pronouns

Third-person copy (short bio, long bio) reads pronouns from **one value** in `src/data/pronouns.ts`:

```ts
export const pronounSet = "she/her";
```

Supported values: `"she/her"`, `"he/him"`, `"they/them"`. The default matches the EPK bio. The About page stays in the first person and does not use this setting.

Bios store tokens such as `{{Subject}}` and `{{possessive}}`. The build replaces them. Do not delete a token if you still want that word to follow the setting.

### Placeholders

If a stat, quote, show, stage plot, photo, or contact detail is not confirmed, the page shows a dashed box that starts with **PLACEHOLDER: awaiting B!FF's confirmation**. Do not invent a number, a quote, a date, or a public email to fill one. Set the field in the data file and the box goes away.

The old kit’s Instagram view claim for Father’s Daughter is **not published**. It stays a placeholder until B!FF confirms the number and the day it was checked.

### Photos

Press photos are the December 2026 studio set. The credit is “Photos by Dawson Bourdette” in `src/data/photos.ts`. Downloads in `public/press/` are web resolution, and `public/press/biff-press-photos-web.zip` is the same set. Full-resolution originals are still to come. Do not use `11-blue-red-hat-gnr-tee.jpg` as the hero or the Open Graph image. Cover art in `src/assets/covers/` is still the earlier low-resolution artwork.

### What never goes on the site

The old EPK had a personal email address and a personal phone number. They are not in this repo. Do not add them. When B!FF chooses a **public** booking address, the contact and EPK pages currently show placeholders for it. Put that public address in the booking copy in `src/data/bios.ts` only after it is confirmed, and remove the matching placeholder from `src/pages/contact.astro` and `src/pages/epk/index.astro`.

Confirmed socials are Instagram, TikTok, and YouTube, all `@bifferama`. Other icons on the mockup could not be read, so they are not linked.

## Mailing list

Signups go through a small provider interface:

- `src/lib/mailing-list/types.ts` defines `MailingListProvider`
- `src/lib/mailing-list/index.ts` picks the adapter from `MAILING_LIST_PROVIDER` (default `file`)
- `src/lib/mailing-list/adapters/file-store.ts` is the default adapter

The default adapter does **not** call Kit, Mailchimp, Buttondown, or any other service. It appends JSON lines to:

- `.data/mailing-list.jsonl` when you run the site on your own machine
- `/tmp/biff-data/mailing-list.jsonl` on Vercel, unless `DATA_DIR` is set

Vercel’s disk is ephemeral. Signups saved there disappear when the function goes cold or the project redeploys. That is expected for this version. To keep them, either export on a schedule from a host with a real disk, or add an adapter.

### Export

On a machine that has the JSONL file:

```bash
npm run export:signups
```

This writes `exports/mailing-list.csv` (gitignored) with `createdAt`, `id`, `email`, `name`, `source`, and `consent`.

Optional HTTP export, off unless you set a secret:

```bash
curl -H "Authorization: Bearer $EXPORT_TOKEN" https://YOUR_DOMAIN/api/mailing-list/export
```

Without `EXPORT_TOKEN`, that route returns 403 and no addresses.

### Plug in a provider later

1. Add `src/lib/mailing-list/adapters/your-tool.ts` that implements `MailingListProvider`.
2. Register it in `getMailingListProvider()` in `src/lib/mailing-list/index.ts`.
3. Set `MAILING_LIST_PROVIDER` in Vercel.
4. Keep the default `file` adapter for local use.

Do not import a third-party SDK from the default path.

## Contact form

`POST /api/contact` stores name, email, message, and reason. It does not send mail and it does not use a paid form service.

- Adapter: `src/lib/contact/` (same shape as the mailing list)
- Local file: `.data/contact.jsonl`
- Vercel: `/tmp/biff-data/contact.jsonl` (ephemeral, same caveat)
- Export: `npm run export:messages` → `exports/contact.csv`
- HTTP export: `GET /api/contact/export` with `Authorization: Bearer $EXPORT_TOKEN`

To actually notify someone, add an adapter that sends through a mailbox **you already have** (for example your host’s SMTP, or a form endpoint you control) and set `CONTACT_PROVIDER`. Until that exists, messages only live in the JSONL file. Say so to anyone relying on the form: the on-page success text already says the note is saved and not forwarded.

Both forms work without JavaScript. A hidden fax field is a spam trap; if it is filled, the response looks successful and nothing is stored.

## EPK one-sheet

`/epk/print` is the one-page layout. `@page` is US Letter. **Print or save as PDF** uses the browser. `/epk/biff-epk.pdf` is a generated copy of that page.

Regenerate it after copy changes, with the site already running:

```bash
npm run build && npm run preview
# in another terminal, against the preview URL
EPK_URL=http://127.0.0.1:4321/epk/print npm run epk:pdf
```

`epk:pdf` needs Chrome (`CHROME_PATH` overrides the default). Commit the new `public/epk/biff-epk.pdf` so Vercel can serve it without Chrome. Set `SITE_URL` before generating a sheet you will send to venues, or the sheet will not include the real domain.

The one-sheet leads with the pitch, short bio, credits, music, rider, and booking links. Stats, quotes, dates, the stage plot, photo downloads, and any public email or phone stay off the sheet until they are confirmed. The long bio stays on `/epk`.

## SEO

Each page sets its own title and description in `src/data/site.ts`. The layout adds canonical, Open Graph, and Twitter tags. The share image is `public/og/biff.png` (1200×630). Regenerate it with `npm run og:image`.

`robots.txt` and a sitemap are generated at build time. `/epk/print` is `noindex` and is left out of the sitemap. `/api/` is disallowed.

Set the public origin before launch:

```bash
SITE_URL=https://your-real-domain.example
```

Until you do, canonical URLs use `https://example.com`.

## Import into Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New… → Project** and import the repo.
3. Framework preset: **Astro**. Build command: `npm run build`. Output is handled by `@astrojs/vercel` (do not set a custom output directory unless the Astro preset asks for one).
4. Node.js version: 22.
5. Environment variables:
   - `SITE_URL` — production `https://` origin. Add it after the first deploy if you do not know the URL yet, then redeploy.
   - `EXPORT_TOKEN` — optional, only if you want HTTP export of signups and messages.
   - `DATA_DIR` — optional. Leave unset on the free tier.
   - `MAILING_LIST_PROVIDER` and `CONTACT_PROVIDER` — leave unset (`file`) until you add an adapter.
6. Deploy. The free tier fits this project: static pages plus two small functions. No image-optimization add-on is required.

Vercel will not keep mailing-list or contact submissions. Export them from a persistent disk, or plug in an adapter, before you rely on the forms.

Pull requests get a preview deployment on the Vercel Hobby plan. The preview URL is posted on the pull request after a push. It is not the production site. Do not promote a preview to production from the Vercel dashboard unless you mean to replace the live site.

## Brand notes

Colors and type follow the mockup. Headings are [Lilita One](https://fonts.google.com/specimen/Lilita+One). Body text is [Montserrat](https://fonts.google.com/specimen/Montserrat). Both are self-hosted with `@fontsource` (no Google Fonts request at runtime).

Section gradients, top to bottom on the home page: orange hero, pink-to-gold music, blue about, green-to-purple shows, red portrait band, black EPK band, blue portrait band, black contact. The header is a solid navy bar so the white wordmark and links stay readable. The mockup repeated the header on the photo bands; this site keeps a single header so keyboard and screen-reader users are not given the same links three times.

## Project scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Local site with working forms |
| `npm run build` | Production build |
| `npm run preview` | Serve the production build |
| `npm run check` | Pronoun unit test and private-data scan |
| `npm run export:signups` | CSV of mailing-list JSONL |
| `npm run export:messages` | CSV of contact JSONL |
| `npm run epk:pdf` | Rebuild `public/epk/biff-epk.pdf` |
| `npm run og:image` | Rebuild `public/og/biff.png` |
