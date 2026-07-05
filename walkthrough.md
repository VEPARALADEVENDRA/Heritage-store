# Walkthrough: Indian Heritage E-commerce Platform

I have successfully bootstrapped and developed the complete front-end Next.js application based on the detailed psychological design and color palette you provided for the Indian tradition e-commerce platform.

> [!NOTE]
> The project has been created inside your workspace at:
> `c:\Users\deven\Desktop\personal project (Dev)\heritage-store`

## Changes Made

### 1. Project Initialization & Setup
- Initialized a brand new Next.js 15 app router project using Tailwind CSS and TypeScript.
- Configured the exact `60-30-10` psychological color palette within the new Tailwind v4 theme engine (`src/app/globals.css`), applying Ivory Base (`#FAF9F6`), Deep Maroon Heritage (`#800020`), and Saffron Accent (`#FF9933`).
- Installed `lucide-react` for premium scalable vector icons.
- Setup a `mockData.ts` utility file containing Indian heritage products to populate the UI.

### 2. Core E-Commerce Modules Developed

#### The Homepage (The Discovery Layer)
- **Top Hook**: Implemented the grand festive hero banner blending Maroon and Gold to invoke a premium, celebratory feel.
- **Category Hub**: Built a Myntra-style circular avatar category scroller for intuitive visual navigation.
- **Flipkart-style Value Drop**: Created a high-visibility flash sale banner with an active countdown timer component driving scarcity.
- **Anti-Fatigue Grid**: Displayed a cleanly spaced product grid designed to reduce visual clutter and boost exploration.

#### Product Detail Page (The Decision Layer)
- Designed a sophisticated split layout.
- Added Amazon-style **Social Proof** anchors directly below product titles.
- Integrated a prominent **Contextual Size Guide** button.
- Developed the **Sticky Conversion Block (Fitts’s Law)** for mobile viewports, sticking a massive "Add to Bag" (40%) and "Buy Now" (60%) bar to the bottom of the screen to enforce frictionless purchasing.

#### Frictionless Checkout (The Commitment Layer)
- Built a specialized tunnel overlay (`/checkout/[id]`) that intentionally hides the global header and footer to prevent cart abandonment distractions.
- Features a clean step-by-step form view for addresses.
- Highlights a pre-selected **UPI Default Trust Payment** block.

## How to Run the Project

1. Open your terminal and navigate to the project directory:
   ```bash
   cd "c:\Users\deven\Desktop\personal project (Dev)\heritage-store"
   ```
2. Start the local development server:
   ```bash
   npm run dev
   ```
3. Open your browser and go to `http://localhost:3000`. 
4. **To test the flow:** Click on any product on the homepage to open its PDP, then click the orange "Buy Now" button to see the Frictionless Checkout tunnel!
