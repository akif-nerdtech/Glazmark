# Glazmark Fenestration — Website

A responsive, SEO-ready business website built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS** for **Glazmark Fenestration**, a Nashik-based architectural glass and aluminium solutions provider (*"From Exterior Envelope to Interior Elegance."*).

---

## Overview

The site showcases seven residential and commercial fenestration product lines across dedicated landing, catalog, product-detail, company, and contact pages:

1. **Glass Facade & ACP Work**
2. **Wardrobe Profile Door**
3. **Slim Glass Partitions**
4. **Premium Glass Railings**
5. **Bathroom Shower Cubicles**
6. **Pleated Mosquito Mesh**
7. **Invisible Grills**

---

## Features

- **Interactive Hero Carousel**: Seven product-focused slides with distinct headlines and descriptions, manual controls, auto-rotation that pauses on hover or keyboard focus and resumes after pointer selection, and support for reduced-motion preferences.
- **Product Catalog & Detail Pages**: 7 product offerings with dedicated SEO URLs, technical feature highlights, application pills, specification tables, related products, and per-product FAQs.
- **Accessible FAQ Accordions**: Keyboard-accessible expandable sections on both the Home and Product Detail pages.
- **Consultation & Contact Forms**: Consultation modal (`Get a Quote` / `Get Consultation` / `Send an Enquiry` with `Escape` key dismissal) and `/contact` enquiry form with shared client-side name/phone validation. Both forms clearly state that enquiries are not sent until a backend is connected.
- **Responsive Navigation**: Sticky desktop header and collapsible mobile menu drawer (`md:hidden`).
- **Security Headers & Image Optimization**: Custom HTTP security headers (`nosniff`, `SAMEORIGIN`, `strict-origin-when-cross-origin`, `Permissions-Policy`), `poweredByHeader: false`, and AVIF/WebP image optimization via `next/image`.

---

## Tech Stack

- **Framework**: Next.js `16.5.1` (App Router, Turbopack, Cache Components)
- **UI Library**: React `19.3.1`
- **Language**: TypeScript (`^5`)
- **Styling**: Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Font**: `Geist` via `next/font/google`
- **Linting & QA**: ESLint (`^10`, `eslint-config-next`), Playwright (`1.65.2`)

---

## Getting Started

### Prerequisites

- **Node.js** `v20+` (verified on `v24.14.0`)
- **npm** `v10+` (verified on `v11.9.0`)

### Installation

```bash
npm install
```

### Environment Setup

No environment variables or `.env` files are required to run or build the application in its current state.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server at `http://localhost:3000` |
| `npm run build` | Create an optimized production build (`next build`) |
| `npm run start` | Start the production server after building |
| `npm run lint` | Run ESLint (`eslint`) |
| `npx tsc --noEmit` | Run TypeScript type checking |

---

## Project Structure

```text
Glazmark/
├── app/
│   ├── [slug]/page.tsx           # Canonical SEO product detail routes
│   ├── about/page.tsx            # About Us page (/about)
│   ├── contact/page.tsx          # Contact & enquiry page (/contact)
│   ├── products/
│   │   ├── [id]/page.tsx         # Product detail alias routes (canonicalized)
│   │   └── page.tsx              # Products catalog page (/products)
│   ├── globals.css               # Tailwind v4 setup, theme tokens, focus styles
│   ├── layout.tsx                # Root layout, fonts, metadata, LocalBusiness JSON-LD
│   ├── page.tsx                  # Home page (/)
│   ├── robots.ts                 # /robots.txt configuration
│   └── sitemap.ts                # /sitemap.xml generator
├── components/
│   ├── AboutPageClient.tsx
│   ├── ContactPageClient.tsx
│   ├── FaqAccordion.tsx
│   ├── Footer.tsx
│   ├── GlazmarkSite.tsx
│   ├── HeroCarousel.tsx
│   ├── Modals.tsx
│   ├── Navbar.tsx
│   ├── ProductCard.tsx
│   ├── ProductDetailClient.tsx
│   ├── ProductsPageClient.tsx
│   └── Sections.tsx
├── data/
│   ├── business.ts              # Shared Glazmark contact and address details
│   └── fenestration.ts           # Product catalog, hero slides, FAQs, process steps
├── hooks/
│   └── useQuoteModal.ts          # Shared consultation modal state hook
├── lib/
│   ├── seo.ts                    # Canonical, Open Graph, Twitter & JSON-LD builders
│   └── validation.ts             # Shared enquiry name & phone validation
├── public/images/                # Brand logos and architectural photography
├── qa/
│   └── run-qa.mjs                # Playwright multi-viewport & E2E audit script
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Available Routes

| Route | Purpose |
|---|---|
| `/` | Home page (Hero carousel, intro, products grid, Why Glazmark, How It Works, FAQs) |
| `/products` | All 7 glass & aluminium products + custom enquiry CTA |
| `/about` | Company overview, founder profile, approach, and business details table |
| `/contact` | Call/email/visit cards, enquiry form, and Kamatwade, Nashik map embed |
| `/glass-facade-acp-work-nashik` | Glass Facade & ACP Work detail page |
| `/wardrobe-profile-doors-nashik` | Wardrobe Profile Door detail page |
| `/slim-glass-partitions-nashik` | Slim Glass Partitions detail page |
| `/glass-railings-nashik` | Premium Glass Railings detail page |
| `/shower-cubicles-nashik` | Bathroom Shower Cubicles detail page |
| `/pleated-mosquito-mesh-nashik` | Pleated Mosquito Mesh detail page |
| `/invisible-grills-nashik` | Invisible Grills detail page |
| `/products/[id]` | Alias product routes (`noindex, follow` with canonical pointing to `/[slug]`) |
| `/robots.txt` | Crawler rules allowing search & AI bots + sitemap URL |
| `/sitemap.xml` | XML sitemap covering all canonical pages |

---

## Responsive Design & SEO

- **Responsive Breakpoints**: Tested across `1440px`, `1280px`, `768px`, `390px`, and `375px` viewports with zero horizontal overflow.
- **Metadata & Social Cards**: Unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph, and `summary_large_image` Twitter Card metadata on all routes.
- **Structured Data**: `LocalBusiness` JSON-LD on all pages; `Service`, `FAQPage`, and `BreadcrumbList` JSON-LD on product detail pages.

---

## Testing

1. Run static checks and production build:

   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

2. Run the Playwright Chromium QA suite (install Chromium once with `npx playwright install chromium`, ensure the app is running at `http://localhost:3000`):

   ```bash
   node qa/run-qa.mjs
   ```

   Set `BASE_URL` to target a different local app URL. Screenshots and `qa-report.json` are generated inside `qa-screenshots/` (excluded from Git via `.gitignore`).

---

## Known Limitations

- **Contact & Enquiry Forms**: Both forms currently validate input in the browser but do not send or store enquiries. After valid input, they explain that the details were not sent and provide the business phone and email. Connect a backend email service or form provider before relying on the forms for production lead capture.

---

## Developer

- **Md Arsad**
