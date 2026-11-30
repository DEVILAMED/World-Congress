# COSCON World Congress

A responsive Next.js App Router website for the 25th World Congress of Aesthetic Medicine, inspired by the Global Aesthetics Summit layout. Built with TypeScript, plain CSS and Lucide icons.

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
- Organiser-supplied congress statistics and all five registration terms are also kept in `lib/congress.ts`. The Schedule of Fees section links to COSCON for current rates and registration; no fee amounts or checkout are hosted here.
- Main page and interactive sections: `components/congress-site.tsx`.
- Styles: `app/globals.css`; shared design tokens: `tokens.css`.
- All photographs and fonts are served locally from `public/`.
- The venue section uses two official Vivanta New Delhi, Dwarka photographs, with a link to the hotel gallery. Original asset sources are recorded in `public/images/IMAGE-SOURCES.txt`.
- Three AI-generated conceptual photographs illustrate clinical teaching, ultrasound technology and hands-on workshops. They appear with explicit AI captions in the programme and fees sections and do not depict real WCAM faculty or events. Optimized WebP assets are in `public/images/aesthetic-*.webp`; the built-in image generation prompt set is recorded in `.hallmark/image-prompts.json`.
- The countdown uses the published event date. It counts to midnight in India on the first congress day. The calendar file uses all-day dates.
- Registration enquiry validates the form and prepares a `mailto:` link. The visitor must open their email app and send the enquiry. There is no registration database, payment integration, or automatic email submission.
- Faculty and the detailed scientific schedule are awaiting announcement. Scientific themes are clearly marked as indicative.
- Event dates, venue, host and contact details were checked against the COSCON homepage on 30 November 2026. See `.hallmark/brand-spec.md` for source notes.
- Congress photos are from the official COSCON site. India Gate photo is sourced from Unsplash (`photo-1587474260584-136574528ed5`). Confirm photography rights before public launch. Fonts: Libre Bodoni and Poppins, distributed under the SIL Open Font License.

This project was created locally in the requested folder and has not been deployed.
