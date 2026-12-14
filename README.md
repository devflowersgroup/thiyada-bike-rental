# Thiyada Bike Rental

English and Thai rental catalogue for a local shop in Hua Hin, Thailand. The website compares published rates in Thai baht and prepares a WhatsApp inquiry for the selected vehicle, dates and optional delivery address. Visitors send the message themselves. The shop confirms all bookings, delivery arrangements and final prices.

## Development

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

React, TypeScript and Vite power both pages. Tailwind CSS, Lucide and Framer Motion provide styling, icons and motion. Fonts are bundled locally. The production build pre-renders the two pages into `dist` for static hosting. No database, service credentials, checkout or live inventory are required.

## Editing content

- Update `src/fleet.ts` for vehicle names, categories, images, deposits and rental periods. Each row stores the daily range followed by 7-day, 14-day and monthly totals. A null value requests a quote. The starting price is derived from the daily rates.
- Edit `src/content.ts`, `src/App.tsx` and `src/Booking.tsx` for translations, FAQs and contact links. Keep the phone, address and coordinates in the structured data in `vite.config.ts` in sync.
- The current catalogue uses illustrations. To switch to photography, place approved images in `public/images/fleet`, update their paths and set `useIllustrations` to false once every model has a photograph. The poster and brand artwork are specific to Thiyada Bike Rental.
- Rates and deposits were cross-checked against [the existing catalogue](https://thiyadabikes.com/). The ADV150 and PCX150 require a quote. The CBR650R is only mentioned as an inquiry.

## Vercel

Import the repository using Vite, run `npm run build` and serve `dist`. The default language is English at `/`, with Thai at `/th/`. The build generates localized canonical and alternate links, Open Graph metadata, LocalBusiness structured data, robots.txt and sitemap.xml.

The public demo uses `noindex,follow`. Before launch, confirm prices, deposits, delivery fees and coverage, licence requirements, insurance and payment options with the owner. Verify permission for any photographs before adding them to a public repository. Set `PUBLIC_LAUNCH=true` for the production build when the owner is ready for indexing. Set `SITE_URL` to the final HTTPS origin to override Vercel’s production URL.

## Checks before publishing changes

Test both languages at phone, tablet and desktop widths. Verify period totals and filters, the expanded pricing table, mobile menu, map marker and the FAQ. Check the date validation against the current day in Bangkok. Inspect the WhatsApp draft for the correct vehicle, dates and destination without sending a test message to the shop.
