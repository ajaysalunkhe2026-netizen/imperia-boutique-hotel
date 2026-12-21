# Imperia Boutique Hotel

A premium, mobile-first hotel information and discovery website for Imperia Boutique Hotel.

## Product scope
- Property, room, amenities, gallery, and contact information.
- Direct WhatsApp booking handoff to the hotel manager.
- Google Analytics 4 for page analytics and a dedicated WhatsApp booking-click event.
- Static-first delivery on Vercel.

## Explicit non-goals
No custom backend, database, admin dashboard, online payment, or in-site reservation engine.

## Technology
- Next.js App Router
- React and strict TypeScript
- Tailwind CSS
- Framer Motion for purposeful motion
- Lucide icons
- Vercel deployment

## Getting started
Requires Node.js 20.9+.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Configure `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GA_ID`, and `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` and in the Vercel project environment.

## Quality checks
```bash
npm run lint
npm run typecheck
npm run build
```

## Project documentation
- [Architecture](docs/ARCHITECTURE.md)
- [Content map](docs/CONTENT-MAP.md)
- [Deployment](docs/DEPLOYMENT.md)

## Release discipline
Work is developed on feature branches. Review the visual experience on mobile and desktop before merging to the production branch or promoting a Vercel deployment.
