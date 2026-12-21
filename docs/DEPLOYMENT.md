# Deployment

## Local setup
1. Install Node.js 20.9 or newer.
2. Copy `.env.example` to `.env.local` and fill in approved public values.
3. Run `npm install`.
4. Run `npm run dev`.

## Production checks
Run lint, typecheck, and production build. Configure the same environment variables in Vercel.

## Launch safety
Connect the Vercel project only after confirming the intended project and domain. Preview deployments should be reviewed on mobile and desktop before production promotion.
