# Verification

- `npm.cmd run build`: passes on Next.js 16.4.6, including TypeScript and prerendering.
- `npm.cmd run typecheck`: passes.
- Browser interaction smoke check: passes at 320, 390, 768, 1024, 1280, 1440 and 1920 pixels with no horizontal overflow.
- Verified primary action above the 1280 × 800 fold, scientific tabs and arrow-key navigation, gallery controls, FAQ expansion, enquiry form and mailto payload, Escape dismissal, mobile navigation, loaded images and absence of browser errors.
- Desktop and mobile screenshots captured with the Hallmark capture and render scripts. Final audit screenshots are in `.hallmark/shots/`.
- Visual review performed in-thread. Corrected centered hero paragraph, dark-surface focus contrast, mobile gallery button labels, minimum control heights and explicit closed-FAQ visibility.
- Final render audit: zero FAIL findings; three intentional composition REFLEX findings waived in the stylesheet and log. Seven warnings reviewed, including the 93-word densest viewport and ten sections retained to cover congress-specific visitor needs.
- The script flags the reference-led short hero, compact event chrome and closing participation band. These are intentional and recorded in `log.json`.
- Static warnings about long link labels and numeric gallery captions are covered by `white-space: nowrap` and tabular numerals in CSS. The calendar DESCRIPTION string is a false positive for form success; the enquiry explicitly states that nothing has been submitted.

Future content: confirmed faculty portraits and scientific timetable would most improve this website. Existing photographs are local assets and can be replaced without changing the layout.

## Theme refresh

Replaced the original gold and forest theme with midnight navy, warm coral and cool white. Added a darker photographic hero, pill buttons, clearer selected tabs, rounded faculty and venue sections, and softer panel depth. This palette is a requested design change rather than a claim about COSCON's official colors.

Production build and TypeScript compilation pass. The existing browser smoke check passes on all seven widths, including keyboard navigation, enquiry form, gallery, FAQ and mobile menu. Refreshed desktop and phone screenshots were inspected in `.reference/theme-preview/`. The local development server already on port 3000 was reused.
