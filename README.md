# SK Jewellers — Sarju Prasad Kamlesh Chandra

> A modern, responsive luxury jewellery showcase built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. Designed for **SK Jewellers** to present certified 22K/18K hallmarked gold, 925 sterling silver, consecrated puja silverware, divine idols, Studex® ear piercing, Govt. Lab-certified gemstones, healing crystals, and bullion.

---

## Table of Contents

- [Overview](#overview)
- [Pages & Routes](#pages--routes)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Design System](#design-system)
- [Security & Configuration](#security--configuration)

---

## Overview

**SK Jewellers** blends six decades of family jewellery heritage with an architectural, editorial web experience. The site is catalogue- and enquiry-focused (no cart, checkout, or user accounts), connecting visitors directly to the showroom via WhatsApp, phone, or email.

---

## Pages & Routes

| Route        | Description                                                                                                                                                                                                     |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`          | Landing page featuring the hero carousel, category showcase, interactive product explorer, craftsmanship story, testimonials, special moments banners, and Instagram community carousel.                        |
| `/[slug]`    | Statically generated collection pages for all 9 categories (`/gold`, `/silver`, `/electroplated`, `/utensils`, `/divine-idols`, `/studex-piercing`, `/gemstones`, `/healing-crystals`, `/gold-silver-bullion`). |
| `/about`     | Brand story, family legacy timeline, founder profiles, promise pillars, craftsmanship showcase, and closing CTA.                                                                                                |
| `/contact`   | Boutique hero, interactive enquiry form with custom dropdown, single-open FAQ accordion, and embedded store map.                                                                                                |
| `/api/rates` | Read-only `GET` endpoint returning cached daily gold & silver rates with safe fallback handling.                                                                                                                |

---

## Key Features

- **Mega-Menu & Collection Navigation:** Responsive header with category-specific sub-product filtering, live spotlight preview cards, search bar, and mobile drawer.
- **Interactive Product Explorer:** Filter by collection, sub-product type, or search query, and inspect items in a Quick View modal with WhatsApp enquiry links.
- **9 Curated Collections:**
  - Gold Jewellery (`22K / 916`)
  - Sterling Silver (`925`)
  - Electroplated Luxury
  - Utensils & Puja Ware
  - Divine Idols & Murti
  - Studex® Piercing
  - Certified Gemstones
  - Healing Crystals (Single & Mixed Bracelets, Crystal Articles, Selenite Trays & Bowls)
  - Gold & Silver Bullion
- **Live Metal Rates API (`/api/rates`):** Server-side cached `GET` handler with upstream fallback and no-leak error handling.
- **Accessible Contact & FAQ:** Custom accessible enquiry-type dropdown (no native OS select) and smooth single-open FAQ accordion.

---

## Tech Stack

- **Framework:** Next.js `16.5.0` (App Router, Turbopack, Cache Components)
- **UI Library:** React `19.3.0`
- **Language:** TypeScript `5`
- **Styling:** Tailwind CSS `v4` (`@tailwindcss/turbopack`)
- **Icons:** Lucide React
- **Fonts:** `Playfair Display` (serif headings) & `Plus Jakarta Sans` (body) via `next/font/google`
- **Code Quality:** ESLint `9` (`eslint-config-next`) & Prettier `3`

---

## Project Structure

```text
sk-jewellers/
├── public/
│   └── images/
│       ├── brand/            # Brand emblem assets
│       ├── generic/          # Bullion & gemstone studio photos
│       └── products/         # Product photography (Studex®, crystals, gemstones, silver)
├── public/about/             # Founder portraits
├── src/
│   ├── app/
│   │   ├── [slug]/           # Dynamic category collection pages
│   │   ├── about/            # About Us page + modular section components
│   │   ├── api/rates/        # GET /api/rates route handler
│   │   ├── contact/          # Contact page + form, FAQ, map, and contactData.ts
│   │   ├── favicon.ico
│   │   ├── icon.png
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/           # Shared UI components (Header, Footer, Hero, ProductExplorer, QuickViewModal, etc.)
│   ├── data/
│   │   └── jewelleryData.ts  # Categories, sub-product mappings, products, testimonials, and social links
│   └── lib/                  # Server-side metal rate fetchers and shared helpers
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- **Node.js** `20+`
- **npm** `10+`

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

---

## Available Scripts

| Command                | Description                                           |
| ---------------------- | ----------------------------------------------------- |
| `npm run dev`          | Starts the Next.js development server.                |
| `npm run build`        | Creates an optimized production build with Turbopack. |
| `npm run start`        | Serves the production build locally.                  |
| `npm run lint`         | Runs ESLint across the codebase.                      |
| `npm run format`       | Formats files with Prettier.                          |
| `npm run format:check` | Checks formatting without modifying files.            |

---

## Design System

- **Surfaces:** Warm Ivory (`#FAF5EE`, `#FBF9F5`) and Champagne (`#F3EADB`)
- **Primary Accents:** Royal Crimson (`#9A1E2E`) and Antique Gold (`#C59B27`, `#9E7518`)
- **Text:** Deep Charcoal (`#1C1814`) and Muted Stone (`#57534E`)
- **Typography:** `Playfair Display` for display/serif headings and `Plus Jakarta Sans` for UI copy

---

## Security & Configuration

- No API keys, database credentials, or `.env` secrets are required to run this application.
- `/api/rates` accepts only `GET` requests, ignores caller query/body/cookie parameters, caches upstream responses on the server, and returns a safe empty-rate structure if upstream feeds are unavailable.
- Never commit `.env*` files or private credentials to version control.
