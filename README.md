# COSCON World Congress

A responsive Next.js App Router website for the 25th World Congress of Aesthetic Medicine, inspired by the Global Aesthetics Summit layout. Built with TypeScript, plain CSS and Lucide icons.

The original navy-and-coral design has been restored, with its centered photographic hero, congress masthead, Libre Bodoni headings and Poppins body text. Design tokens are in `tokens.css`, with page styles in `app/globals.css`. Registration rates, official congress content and the ILAMED scientific partner logos are retained. Fonts and images are served locally.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm`.

## Production

For Hostinger VPS through Coolify, use the included `Dockerfile` and follow [DEPLOYMENT.md](DEPLOYMENT.md).

```sh
npm run build
npm run start
```

## Content and behavior

- Change event details and scientific themes in `lib/congress.ts`.
- Organiser-supplied congress statistics and all five registration terms are kept in `lib/congress.ts`. The five registration categories, all three rate tiers and complimentary Super Early Bird benefits are in `lib/registration.ts`. The rate table shows INR amounts excluding GST, with Super Early Bird through 31 January 2027 and Early Bird through 31 July 2027. The complimentary offer has no expiry, countdown or 24-hour urgency message. Registration and payment remain on COSCON's official website.
- Main page and interactive sections: `components/congress-site.tsx`.
- Styles: `app/globals.css`; shared design tokens: `tokens.css`.
- All photographs and fonts are served locally from `public/`.
- The venue section uses two official Vivanta New Delhi, Dwarka photographs, with a link to the hotel gallery. Original asset sources are recorded in `public/images/IMAGE-SOURCES.txt`.
- The introduction, programme, fee cards and expanded six-photo gallery use real photographs from COSCON's official 2023–2026 archives. Selection data is in `lib/congress-images.ts`, and original source URLs and media IDs are recorded in `public/images/COSCON-ARCHIVE-SOURCES.json`. Past-event captions distinguish these from the forthcoming 2027 event. Previously generated images remain available in `public/images/` but are no longer referenced by the page.
- The countdown uses the published event date. It counts to midnight in India on the first congress day. The calendar file uses all-day dates.
- Register Your Interest reproduces the COSCON homepage fields and dropdown options, with an inline form and navigation popup. Submission uses `/api/register-interest`; connect a Google Apps Script webhook as described below. Until connected, the form reports that submission is unavailable and does not claim to have saved details.
- Faculty and the detailed scientific schedule are awaiting announcement. Scientific themes are clearly marked as indicative.
- Event dates, venue, host and contact details were checked against the COSCON homepage on 30 November 2026. See `.hallmark/brand-spec.md` for source notes.
- Congress photos are from the official COSCON site. India Gate photo is sourced from Unsplash (`photo-1587474260584-136574528ed5`). Confirm photography rights before public launch. Fonts: Libre Bodoni and Poppins, distributed under the SIL Open Font License.

This project was created locally in the requested folder and has not been deployed.

## Connect the interest form to Google Sheets

Set the server environment variable `GOOGLE_SHEETS_WEBHOOK_URL` in `.env.local` (locally) or in your hosting environment, then restart/redeploy. Use the deployed Google Apps Script web app URL, ending in `/exec`.

The server sends URL-encoded POST fields: `name`, `email`, `countryCode`, `phone`, `qualification`, `tickets`, and `submittedAt` (UTC ISO timestamp). Access these through `e.parameter` in Apps Script and append them to your sheet in your preferred column order. Return JSON `{"result":"success"}` only after saving the row. Deploy the script to execute as the sheet owner and allow access from Anyone so the website server can submit. The webhook URL stays on the server.

Form source: `components/interest-form.tsx`. Submission handler: `app/api/register-interest/route.ts`. Fields and options were checked against https://www.cosconcongress.com/ on 1 December 2026.
