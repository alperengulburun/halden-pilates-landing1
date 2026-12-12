# Halden Pilates — Landing Page & Booking Funnel

A conversion-focused landing page for a (fictional) boutique Pilates studio, built as a portfolio project.
The goal of the page is one action: **book a free trial class**.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Server Actions

## What's inside

- **Hero with a single clear CTA**, trust stats and a sticky header CTA
- **Class cards**, a 3-step "how your first visit works" section, **pricing** and an **FAQ** (native `<details>`, no JS needed)
- **Booking form** built with a Server Action and `useActionState`:
  - server-side validation with field-level error messages, values kept on error
  - accessible labels, `aria-invalid` / `aria-describedby`, keyboard-friendly radio cards
  - pending state on the button, success screen after submit
  - honeypot field against spam bots
  - optional **CRM/webhook integration**: set `BOOKING_WEBHOOK_URL` and every lead is POSTed as JSON (works with GoHighLevel, Zapier, Make, HubSpot workflows…)
- Fully **responsive** (mobile-first), statically prerendered, SEO + Open Graph metadata
- No stock photos: the hero art is pure CSS, so the page stays fast

## Run locally

```bash
npm install
npm run dev
```
Open <http://localhost:3000>.

Optional `.env.local`:
```
BOOKING_WEBHOOK_URL=https://hooks.example.com/your-webhook
```

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new) — no configuration needed.

## Structure

```
src/
  app/
    page.tsx       all landing sections
    actions.ts     bookTrial Server Action (validation, webhook, logging)
    layout.tsx     fonts + metadata
    globals.css    Tailwind theme (colors, fonts)
  components/
    BookingForm.tsx  client form with useActionState
  lib/
    booking.ts     shared types + validation
```

---
*Halden Pilates is a fictional business created for this demo.*
