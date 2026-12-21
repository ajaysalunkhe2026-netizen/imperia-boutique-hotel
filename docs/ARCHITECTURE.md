# Architecture

## Principles
- Static-first hotel information experience; no custom backend, database, admin panel, or online payment.
- Next.js App Router with strict TypeScript.
- Hotel facts live in typed data modules, not scattered across UI components.
- Reusable, accessible components; responsive layouts; optimized media.
- Environment variables hold deployment-specific public configuration.

## Structure
- `src/app`: routes, root layout, global styles, metadata.
- `src/components`: reusable interface components.
- `src/sections`: homepage and landing-page sections.
- `src/data`: typed hotel content.
- `src/lib`: WhatsApp and analytics helpers.
- `public`: approved photography, video, icons, and brand assets.
- `docs`: architecture, design, content, and deployment decisions.

## Booking and analytics
Booking opens a WhatsApp chat with the hotel manager. GA4 records the dedicated `whatsapp_booking_click` event. No booking data is stored by this site.

## Quality gates
Run `npm run lint`, `npm run typecheck`, and `npm run build` before merging or deploying.
