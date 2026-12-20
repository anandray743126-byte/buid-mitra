# BuildMitra — Website & Mobile App Development Platform

> **Your Idea. Our Digital Solution.**

BuildMitra is a clean, friendly, mobile-first service platform built for ordinary customers, small business owners, shop owners, and entrepreneurs who want a professional website or mobile application without technical confusion.

## Features

- **Focused Homepage:** Immediately presents the two core services — **Website Development** and **Mobile App Development** — with custom SVG illustrations.
- **Website Development Categories (`/websites`):** Business, E-commerce, Portfolio, Personal, School & College, and Custom Websites.
- **Mobile App Development Categories (`/apps`):** Business, Shopping, Education, Booking, Delivery, and Custom Mobile Apps.
- **Guided 6-Step Project Requirement Form (`/start`):** Progress indicator, back/edit support, friendly validation, and real database persistence with Reference ID confirmation.
- **Automated Chat Assistant (`BuildMitra Assistant`):** Floating bottom-right assistant with quick replies for Website Development, Mobile App Development, and FAQs, answer memory, editing, human escalation, and direct enquiry submission. Ready for future server-side AI upgrade via `/api/chat`.
- **Configurable WhatsApp & Email Integration:** Uses environment variables (`NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_CONTACT_EMAIL`) — never displays invented phone numbers.
- **Protected Admin Enquiry Dashboard (`/admin`):** Secure HMAC-signed HttpOnly session login to view, filter, search, add notes, update status (`new`, `contacted`, `in_progress`, `completed`), or delete enquiries.
- **Vercel-Ready & Honest Storage:** Uses Supabase in production (and a local JSON fallback in `data/enquiries.json` for local development). Never shows a fake success message if storage fails or is unconfigured on serverless.

## Getting Started

```bash
cd buildmitra
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables (`.env.local`)

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional | International WhatsApp number (digits only, e.g., `919876543210`). Leave blank if not configured yet. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Public contact email displayed in the Contact section and chatbot. |
| `NEXT_PUBLIC_SUPABASE_URL` | Production | Your Supabase project URL. |
| `SUPABASE_SERVICE_ROLE_KEY` | Production | Server-side Supabase service role key (keep secret — never expose to the browser). |
| `ADMIN_EMAIL` | For `/admin` | Admin sign-in email. |
| `ADMIN_PASSWORD` | For `/admin` | Admin sign-in password. |
| `ADMIN_SESSION_SECRET` | For `/admin` | Random secret string (minimum 16 characters, 32+ recommended) for signing session cookies. |
| `AI_API_KEY` | Optional | Reserved for future server-side AI integration in `/api/chat`. |

## Supabase Setup

1. Create a new Supabase project.
2. Open **SQL Editor** and run the SQL in [`supabase/schema.sql`](./supabase/schema.sql).
3. Copy your Project URL and Service Role Key into `.env.local` (and Vercel Project Settings).

## Scripts

- `npm run dev` — Start the development server
- `npm run build` — Create a production build
- `npm run start` — Start the production server
- `npm run typecheck` — Run TypeScript checking (`tsc --noEmit`)

## Deployment (Vercel)

1. Push the `buildmitra` project to Git (or set Vercel **Root Directory** to `buildmitra`).
2. Add the required environment variables in Vercel Project Settings.
3. Deploy — Vercel will run `npm run build` automatically.
