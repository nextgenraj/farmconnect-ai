# FarmConnect AI

**Milestone 2 – Full Stack Frontend & AI-Powered Application Development**

FarmConnect AI is a full-stack farm-to-table produce marketplace and AI listing assistant built with Next.js (App Router), Tailwind CSS, React Context API, RESTful API route handlers, and Google Gemini AI.

---

## Problem Statement & Target Users

### Target Users
- **Local & Small-Scale Farmers:** Growers who harvest seasonal produce and need a quick, low-friction way to publish listings and determine fair direct-to-consumer prices.
- **Household Buyers & Local Kitchens:** Consumers, neighborhood co-ops, and independent restaurants seeking fresh, traceable local produce without retail middleman markups.

### Core Problem It Solves
Small farmers frequently lose 25–40% of revenue to intermediaries and struggle to write compelling marketplace copy or benchmark fair retail prices. FarmConnect AI connects farmers directly with local buyers and embeds a server-side Gemini AI assistant that drafts buyer-ready descriptions, storage tips, and fair price ranges (`Quick Sale`, `Fair Recommended`, and `Boutique Peak`) from basic crop inputs.

---

## Key Features

- **Marketplace Discovery (`/`):** Search by crop, farm, or city; filter by produce category (`Vegetables`, `Fruits`, `Grains`, `Dairy & Honey`, `Herbs`) and organic status; view freshness badges, stock counts, and loading skeletons with error retry handling.
- **Dynamic Harvest Detail Pages (`/produce/[id]`):** Deep-dive product view with farmer provenance, storage tips, quantity selector, basket actions, plus inline Edit & Delete modals.
- **Farmer Studio & AI Assistant (`/farmer`):** Controlled produce creation form with field-level validation and one-click **FarmConnect AI Pricing & Copy Assistant** powered by `@google/genai` on the server (with automatic smart fallback if no API key is configured). Also includes an inventory table with full Edit and Delete CRUD operations.
- **Basket & Direct Checkout (`/orders`):** Persistent shopping basket with immutable quantity updates, validated checkout form (required fields + email format check), automatic stock decrementing on order placement, and confirmed order history.
- **Role Switcher (`Buyer` / `Farmer`):** Global mode toggle in the responsive navigation bar (with mobile hamburger menu) tailored for each user flow.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router) with React 19, functional components, and JSX
- **Styling:** Tailwind CSS 3.4 with custom `brand`, `harvest`, and `soil` palette tokens
- **Global State:** React Context API (`MarketplaceProvider` + `useMarketplace`)
- **Networking:** Browser `fetch` API communicating with Next.js Route Handlers
- **AI Provider:** Google Gemini (`@google/genai` Interactions API, server-side only in `app/api/ai/route.js`)
- **Icons:** `lucide-react`
- **Deployment:** Ready for Vercel

---

## Local Setup Instructions

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Edit `.env.local` and add your Google Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey):
```env
GEMINI_API_KEY=your_actual_gemini_api_key
GEMINI_MODEL=gemini-4-hydrogen
```
> **Note:** Never commit `.env.local` (it is listed in `.gitignore`). If `GEMINI_API_KEY` is omitted during evaluation, `/api/ai` gracefully falls back to `lib/aiFallback.js` and clearly labels the output as a Smart Market Estimate.

### 3. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

### 4. Production build check
```bash
npm run build
npm run start
```

---

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `GEMINI_API_KEY` | Recommended (fallback included) | Server-side Google Gemini API key used exclusively in `app/api/ai/route.js`. |
| `GEMINI_MODEL` | Optional | Defaults to `gemini-4-hydrogen`. |

---

## Step-by-Step Vercel Deployment Guide

1. **Push to GitHub/GitLab/Bitbucket:**
   Ensure `.env.local` is **not** tracked (`git status` should ignore it via `.gitignore`), then push your repository.
2. **Import Project on Vercel:**
   Sign in to [vercel.com](https://vercel.com), click **Add New → Project**, and import your `farmconnect-ai` repository.
3. **Configure Build Settings:**
   Vercel auto-detects Next.js (`npm run build` and output `.next`). Leave root directory as `.` (or the folder containing `package.json`).
4. **Set Environment Variables in Vercel:**
   Go to **Project Settings → Environment Variables** and add:
   - `GEMINI_API_KEY` = your Gemini API key (for Production, Preview, and Development).
   - `GEMINI_MODEL` = `gemini-4-hydrogen` (optional).
5. **Deploy:**
   Click **Deploy**. Once live, test `/`, `/farmer` (including the AI assistant), `/produce/[id]`, and `/orders`.

---

## Assignment Requirements Verification Checklist

| Requirement | Implementation Details | File(s) |
| --- | --- | --- |
| **A. Component-based architecture** | Organized `/components/ui`, `/components/layout`, `/components/features`, `/app`, `/context`, `/lib`, `/hooks` | Project root |
| **A. Props destructuring & 5+ reusable UI components** | `Button`, `Card` (+ subcomponents), `Input`/`Select`/`Textarea`, `Badge`, `Modal`, `SkeletonCard` | `components/ui/*` |
| **A. Conditional & `.map()` rendering with keys** | Category pills, produce grid, inventory rows, cart items, order lines, skeletons, empty/error states | `app/page.jsx`, `app/farmer/page.jsx`, `app/orders/page.jsx` |
| **A. Multi-page & dynamic routing** | `/`, `/farmer`, `/orders`, and dynamic `/produce/[id]` | `app/**/page.jsx` |
| **B. `useState`, `useEffect`, events, immutable state** | Local state, side-effect fetches/timers/storage sync, immutable array/object updates | `context/MarketplaceContext.jsx`, `hooks/useProduceForm.js` |
| **B. Controlled forms & validation** | Required checks, positive price/integer stock, email regex, inline `role="alert"` errors | `components/features/ProduceForm.jsx`, `app/orders/page.jsx`, `lib/formatters.js` |
| **B. React Context API** | `createContext`, `MarketplaceProvider` wrapping `app/layout.jsx`, `useMarketplace()` consumers | `context/MarketplaceContext.jsx`, `app/layout.jsx` |
| **C. Responsive Tailwind UI & mobile menu** | Consistent earth-tone palette, responsive Grid/Flexbox, sticky Navbar with mobile hamburger drawer | `tailwind.config.js`, `components/layout/Navbar.jsx` |
| **D. REST API Full CRUD + Loading/Error** | `GET/POST /api/produce`, `GET/PATCH/DELETE /api/produce/[id]`, `GET/POST /api/orders`, skeletons & retry | `app/api/produce/**`, `app/api/orders/route.js`, `lib/store.js` |
| **E. Meaningful Server-Side AI Feature** | Google Gemini structured JSON listing copy & fair price advisor with loading/error states & fallback | `app/api/ai/route.js`, `components/features/AiAssistantPanel.jsx`, `lib/aiFallback.js` |
| **Security** | Server-only `process.env.GEMINI_API_KEY`, `.env.example` provided, `.env.local` in `.gitignore` | `.gitignore`, `.env.example`, `app/api/ai/route.js` |
| **Seed Data** | 8 realistic produce listings + 1 sample confirmed order on first run | `lib/seedData.js` |
