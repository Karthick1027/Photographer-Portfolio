# Marabu Studio

A Tamil Nadu photography portfolio demo by SK TECH DIGITAL. Built with Vite and TypeScript. The studio identity, generated photographs, prices, highlights, testimonials, and contact details are demo content.

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

The build writes static files to `dist/`. Publish that directory to a static host and set the public URL in `src/config.ts` so social previews resolve correctly.

## Customize the studio

Update `src/config.ts` with the photographer's branding, contact details, services, portfolio, testimonials, and profile links. The same file holds INR starting prices, enquiry budget ranges, and wedding package inclusions. Store replacement images in `public/photos/` with the configured filename and width suffix, such as `tamil-portrait-320.webp`. Update alt text and replace the sample pricing note. Set `demo` to false when the content and contact details are ready for a live studio.

## Enquiry delivery

Set `studio.whatsapp` to the studio’s international WhatsApp number. The form prepares the message, and the visitor sends it in WhatsApp. With no studio number, WhatsApp asks the visitor to choose a recipient.

For direct enquiries, set `VITE_ENQUIRY_ENDPOINT` before building. The form sends a JSON POST with `name`, `email`, `phone`, `service`, `date`, `location`, `budget`, and `message`. Return a successful HTTP response with `{"ok":true}` once the enquiry is accepted. Cross-origin endpoints must allow the portfolio’s origin. Validate and rate-limit submissions on the server. Keep credentials server-side because Vite exposes this setting in the browser.

An enquiry started from a wedding package preselects that package. The selection is included in the submitted message or the WhatsApp draft.
