# yurtemre

Personal portfolio and tools website built with Preact, Vite, Nitro, and Tailwind CSS, configured for deployment on Vercel.

## Development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

Import this repository in Vercel (or run `vercel` with the Vercel CLI). Vercel automatically detects the Vite + Nitro setup, runs `npm run build`, and deploys the SSR functions and static assets from `public/` with zero extra configuration.
