# VELORA Fashion Store

VELORA is a responsive, frontend-only fashion storefront built with Next.js App Router, React, TypeScript, Redux Toolkit and custom CSS.

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer

## Installation

```bash
npm ci
```

## Local development

```bash
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Quality checks

```bash
npm run check
```

This runs:

1. TypeScript validation
2. Unit tests
3. Optimized production build

## Environment

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the deployed domain.

## Included features

- 20-product sample catalogue
- Category, search, sorting and price filtering
- Product detail pages with variants and quantity
- Persistent cart and wishlist using localStorage
- Responsive product, checkout, account and admin layouts
- Demo checkout confirmation
- Product sitemap and robots configuration
- Loading, error and custom 404 states

## Project structure

- `app/` — routes and global layout
- `components/` — reusable interface components
- `lib/` — Redux store, catalogue and cart calculations
- `tests/` — Vitest unit tests
- `public/` — public static assets

## Customization

- Catalogue: `lib/products.ts`
- Shopping state: `lib/store.ts`
- Visual system and responsive layout: `app/globals.css`
- Homepage content: `app/page.tsx`
- Site metadata: `app/layout.tsx`

## Delivery scope

This delivery is a complete frontend prototype, not a live commerce backend.

Before production commerce launch, connect:

- Authentication and account storage
- Database and inventory management
- Order and payment APIs
- Real payment gateway
- Server-side checkout validation
- Admin authorization
- Newsletter subscription API

The checkout, account and admin screens clearly identify demo behavior and do not process or transmit real payment or account data.
