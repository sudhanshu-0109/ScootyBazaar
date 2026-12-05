# SCOOTY BAZAAR — India's Premier Scooter Marketplace

A premium automotive & scooter marketplace website frontend built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, closely replicating the design language, editorial typography, and minimalist showroom composition from the reference.

---

## 🚀 Quick Start

Run the local development server:

```bash
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

To create an optimized production build:

```bash
npm run build
npm run preview
```

---

## 🎨 Visual Design Language & Features

- **Reference Match:** Recreates the exact warm-white background (`#F5F5F2`), brand orange accent (`#FF6B00`), black editorial typography, and clean scooter presentation.
- **Hero Section:**
  - `INDIA'S SCOOTER MARKETPLACE ───────` uppercase category label
  - Large bold italic headline: `FIND YOUR NEXT RIDE.`
  - Central showroom scooter with realistic ground shadow and whitespace
  - Background editorial typography (`Space Grey`, `White`, `Mint Green`, `Series 1`) layered behind the scooter
  - Interactive vertical color selector (Mint Green, Space Grey, Pearl White, Cosmic Red, True Blue) with smooth crossfade
  - Slider controls (`01 — 04` with `<` `>`) switching between Ather 450X, Honda Activa 110, TVS Jupiter 110, and Suzuki Access 125
  - Specification strip (`109.5 cc Engine`, `50–55 km/l Mileage`, `5.3 L Fuel Tank`, `106 kg Kerb Weight`) with animated counters
- **Product Sub-Navigation:** `Introduction`, `Intelligence`, `Performance`, `Charging`, `Pricing` with `[Test Ride]` and `[Book Now]` actions.
- **Explore Categories:** Wide minimal cards for Petrol Scooters, Electric Scooters, City Commuter, Performance, and Family Friendly.
- **Popular Scooters:** Grid with ratings, brand badges, quick specs, wishlist toggle, compare toggle, and view details.
- **Compare Section:** Editorial head-to-head section (`COMPARE BEFORE YOU RIDE.`) with 2 facing scooters and `VS` badge.
- **Dedicated Compare Page:** Full side-by-side spec comparison table for up to 3 scooters with subtle highlighting of superior metrics.
- **Interactive EMI Estimator:** Real-time EMI calculation based on:
  $$\text{EMI} = \frac{P \times r \times (1+r)^n}{(1+r)^n - 1}$$
  with interactive sliders for down payment, loan tenure, interest rate, and bank offers.
- **Become a Seller Hub:** 4-step listing workflow (`01 Add your scooter`, `02 Set your price`, `03 Add photos`, `04 Publish your listing`) with live interactive buyer card preview and celebration confetti.
- **Product Detail Experience:**
  - 6 camera angles: Hero 3/4, Left Side, Right Side, Front Apron, Rear Cowl, and TFT Cluster
  - Smooth animated tabs: Overview, Specifications, Features, Colours, EMI Calculator, and Customer Reviews
  - On-Road price breakdown modal with RTO tax and insurance calculation
- **Modals & Drawers:**
  - Complimentary Test Ride booking modal (Showroom or Doorstep)
  - Online Reservation modal (₹999 refundable token)
  - Instant live search modal with keyboard shortcuts
  - Slide-out wishlist drawer

