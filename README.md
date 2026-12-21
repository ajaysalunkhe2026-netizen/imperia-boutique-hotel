# Imperia Boutique Hotel

A responsive, information-first hotel website built with Next.js for Imperia Boutique Hotel, Rabale, Navi Mumbai.

## Scope
- Hotel overview, room categories, amenities and location information
- Direct WhatsApp enquiry link (no booking backend or online payment)
- No database, admin dashboard or customer accounts
- Designed for mobile and desktop

## Run locally
```bash
npm install
npm run dev
```

## Environment
Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to the hotel's WhatsApp number in international format with country code and digits only (India: 91XXXXXXXXXX). Until configured, enquiry links point to the contact section.

## Before production
- Add approved hotel photography to replace visual placeholders.
- Confirm the hotel's WhatsApp number and contact details.
- Confirm final address and any additional facilities.
- Add the Google Analytics measurement ID and a dedicated WhatsApp enquiry-click event.
- Run `npm run build` and review on mobile and desktop before production deployment.

## Deployment
Connect this repository to the Vercel project `imperia-boutique-hotel`. Production domain changes should only happen after preview approval.
