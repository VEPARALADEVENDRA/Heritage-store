# Indian Heritage E-commerce Platform

We will build a high-converting e-commerce platform tailored for traditional Indian products using Next.js and Tailwind CSS, incorporating the psychological design principles of Amazon, Flipkart, and Myntra.

> [!NOTE]
> As an AI, I cannot directly generate a Figma file (`.fig`) or a live Figma link. However, I can implement the exact design system, components, and user flows described in your prompt directly into a functional Next.js + Tailwind CSS web application, effectively bringing the Figma module you envisioned to life.

## User Review Required

> [!IMPORTANT]
> Since this is a completely new startup project, we will need to bootstrap a new Next.js project. Please confirm if you would like me to create this inside your current workspace (`c:\Users\deven\Desktop\personal project (Dev)`). Let's call the project folder `heritage-store`.

## Open Questions

1. **Backend Integration**: You mentioned "full stack project". Would you like a minimal backend using Next.js API routes with a mock database (e.g., JSON file or in-memory array) to start, or do you have a specific database (like PostgreSQL, MongoDB, or Firebase) in mind?
2. **Tailwind Version**: We will use Tailwind CSS for styling. Is the default setup with Next.js App Router (Tailwind v3) fine, or do you have a specific version preference?
3. **Images**: For the initial build, can I use high-quality placeholder images for traditional Indian clothing and heritage crafts, or do you have specific assets to provide?

## Proposed Changes

### 1. Project Initialization & Setup
- Initialize a new Next.js project with App Router, TypeScript, and Tailwind CSS.
- Configure `tailwind.config.ts` to include the psychological color palette:
  - `Surface-Base` (60%): `#FAF9F6` (Ivory)
  - `Brand-Primary-Heritage` (30%): `#800020` (Rich Maroon)
  - `Brand-Accent-CTA` (10%): `#FF9933` (Saffron/Marigold)
  - `Status-Urgency`: `#D22B2B`
  - `Text-Main`: `#1A1A1A`

### 2. Core E-commerce Components
- **Global Navigation Bar**: Clean and modern navigation with a logo, search bar, and cart icon.
- **Sticky Bottom Action Bar**: A mobile-optimized bottom bar for the Product Detail Page (40% "Add to Bag", 60% "Buy Now").
- **Product Card**: High-conversion cards featuring original price strikethroughs and trust badges.
- **Urgency Banners**: Flipkart-style countdown timers for flash sales.

### 3. Page Modules
- **Homepage (The Discovery Layer)**:
  - Hero banner with festive colors.
  - Category Hub with circular avatar cards ("Festive Kurtas", "Heritage Sarees").
  - "Deal of the Day" section with countdown clock.
- **Product Listing Page (The Filtration Layer)**:
  - Clean grid layout (2-column mobile, 4-column desktop) with trust anchors ("100% Authentic Handloom").
- **Product Detail Page (The Decision Layer)**:
  - High-resolution product images.
  - Contextual Size Guide.
  - Sticky Conversion Block at the bottom.
- **Checkout Page (The Commitment Layer)**:
  - Frictionless, single-focus checkout tunnel without global navigation distractions.
  - Default trust payments with secure payment icons.

## Verification Plan

### Automated Tests
- N/A for this initial prototyping phase, but we will ensure type safety using TypeScript.

### Manual Verification
- We will run the local development server (`npm run dev`) and verify:
  - The color palette is consistently applied and reflects the 60-30-10 rule.
  - The responsive design works flawlessly on both mobile and desktop views.
  - The interactive flows (Homepage -> PLP -> PDP -> Checkout) function seamlessly.
  - The psychological triggers (urgency timers, high-contrast CTA buttons, trust badges) are prominent and visible.
