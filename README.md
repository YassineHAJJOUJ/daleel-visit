# daleel.visit

A Next.js (App Router) + TypeScript + TailwindCSS project for booking Moroccan cultural site tickets with audio-guide experiences.

## Tech stack
- Next.js (latest stable)
- React + TypeScript
- TailwindCSS
- ESLint
- lucide-react icons

## Setup
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available routes
- `/` Home
- `/sites` Sites listing with filters
- `/sites/[slug]` Site details / discover
- `/plan` Booking hub
- `/book/[slug]` Site booking form
- `/cart` Cart
- `/checkout` Checkout
- `/contact` Contact page

## Notes
- All content is mock data from `src/data/sites.ts`.
- Cart state uses React Context with `localStorage` persistence.
- No backend or payment integration included.
