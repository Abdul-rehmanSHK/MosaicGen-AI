# Zakiah Mosaics — AI Surface & Architectural Design Studio 🏛️✨

> **Production-Ready, Full-Stack Architectural Surface & Mosaic Design Platform** for Zakiah Mosaics Studio. Built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Neon PostgreSQL + Prisma ORM, Auth.js (v5), **Nano Banana 3** AI Image Synthesis, and **Gemini 3.5 / 3.8** Multimodal Surface Vision.

---

## 🌟 Core Features & Studio Workflows

### 🎨 1. Customize Your Space — Room Photo & Strict Photo-Locked Mask Studio (`/`)
- **Room Photo Upload & Drag-and-Drop**: Upload JPEG, PNG, or WebP interior/exterior photography up to 10 MB.
- **Multimodal AI Surface Detection (`lib/surfaceDetector.ts`)**: Powered by **Gemini 3.5 Flash Lite & Gemini 3.8 Flash** vision to automatically locate and segment *Auto-detect*, *Backsplash*, *Accent wall*, *Floor medallion*, *Pool*, *Entryway*, or custom surfaces within `0–1000` normalized photo coordinates.
- **Strict On-Photo-Only 1:1 Mask Tool (`CanvasDraw.tsx`)**:
  - Dynamically locks canvas geometry 1:1 to the uploaded photo's natural aspect ratio (zero sidebars, zero spill outside the image).
  - Gold mask brush, eraser, brush size slider, and brush-radius boundary clamping ensure masks apply strictly inside the photograph.
- **Strict Prompt & Specification Adherence**:
  - **Surface Finishes**: *Polished High-Gloss*, *Satin Honed*, *Antiqued Tumbled*, *Textured Matte*.
  - **Grout Lines**: *Champagne Gold*, *Pure Thassos White*, *Charcoal Slate*, *Platinum Silver*.

### ✨ 2. Imagine From Scratch — Pure Generative Mosaic Studio (`/from-scratch`)
- Text-to-mosaic synthesis for standalone architectural murals, tile patterns, and floor medallions without requiring a room photo.
- Live **Inspiration Catalog Gallery** synced directly with the admin Product Catalog.

### 🧭 3. Find Your Aesthetic — Interactive Style Curator (`/finder`)
- 4-step interactive quiz (*Style*, *Geometric Shape & Aspect Ratio*, *Color Story*, *Target Space*) generating tailored mosaic compositions in true landscape (`1200×750`), portrait (`750×1200`), or medallion/square (`1024×1024`) aspect ratios.

### 🔑 4. Frictionless Email OTP Verification & Client Portfolio
- **Pre-Generation OTP Gate**: 6-digit email verification code (5-minute expiry) via Gmail SMTP (`nodemailer`) / `Resend` API with 7-day HMAC-SHA256 verification tokens (`zm_verified_token`).
- **My Generations Portfolio**: Clients can view, compare, and download high-resolution renders anytime.
- **Material Estimator & Conversion Modals**: Automatic `sq.ft`, hand-cut tesserae chip count (`~144 chips/sq.ft`), and fabrication cost estimation connected to **Request Quote / Sample Box** and **Speak to a Specialist** modals.

### 🛡️ 5. Enterprise Admin Portal & CMS (`/nextjs-app`)
Protected by **Auth.js v5** middleware with Role-Based Access Control (`ADMIN` & `CONTENT_EDITOR`):
- **Dashboard & Analytics (`/nextjs-app`)**: Live telemetry on client accounts, AI renders, and quote inquiries.
- **AI Studio Generations (`/nextjs-app/generations`)**: Client-grouped generation portfolios, full-res downloads, and Trash Box restore/purge.
- **Products Catalog (`/nextjs-app/products`)**: Manage authentic mosaic products, `$ / sq.ft` pricing, specs JSON, and studio visibility flags.
- **Pages Content CMS (`/nextjs-app/pages`)**: Edit studio headlines/copy and publish dynamic showcase pages at `/[slug]`.
- **Client Inquiries CRM (`/nextjs-app/inquiries`)**: Manage quote & specialist leads (`NEW`, `CONTACTED`, `IN_PROGRESS`, `CLOSED`), notes, and quote values.
- **Media Library (`/nextjs-app/media`)**: Sharp-powered image compression and asset management.
- **Appearance & Navigation (`/nextjs-app/appearance`)**: Customize brand identity, header navigation, footer links, and contact info.
- **Optimization & Cache (`/nextjs-app/optimization`)**: On-demand Next.js tagged cache invalidation (`products`, `pages`) and PostgreSQL `ANALYZE` maintenance.
- **Users & Roles (`/nextjs-app/users`)**: Admin and Content Editor account management.

---

## 🧠 Multi-Tier AI & Image Engine (`lib/ai.ts`)

| Component | Model / Engine | Role |
| :--- | :--- | :--- |
| **Image Synthesis** | **Nano Banana 3** (`gemini-nano-banana-3`, `gemini-3-pro-image`) | Primary high-resolution mosaic texture and concept generation (legacy Flash image models retired). |
| **Surface Vision** | `gemini-3.5-flash-lite`, `gemini-3.8-flash`, `gemini-3.5-flash` | Multimodal room surface segmentation (`box_2d` & perspective polygons). |
| **Design Spec Parser** | `gemini-3.5-flash-lite` / `gemini-3.8-flash` + Rule Engine | Extracts exact hex color palettes, metallic accents, and tile geometry (*Star & Cross*, *Fish Scale*, *Hexagon*, *Herringbone*, *Medallion*, *Diamond*, *Subway*, *Wave*). |
| **Strict Photo Compositor** | **Sharp + Artisan SVG Tesserae Engine** | RGBA pixel-locked mask compositing (`alpha = 255` inside mask, `alpha = 0` outside) keeping 100% of unmasked room pixels untouched. |

---

## 🚀 Environment Configuration (`.env.local.example`)

Copy `.env.local.example` to `.env.local` (or configure in **Vercel Project Settings → Environment Variables**):

```env
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."

AUTH_SECRET="your-secure-auth-secret"
NEXTAUTH_URL="https://mosaic-gen-ai.vercel.app"

GEMINI_API_KEY="your-google-ai-studio-key"
GEMINI_IMAGE_MODEL="gemini-nano-banana-3"

SMTP_HOST="smtp.gmail.com"
SMTP_PORT="465"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-16-char-app-password"
```

---

## 🛠️ Local Development & Production Build

```bash
npm install
npx prisma db push
npm run dev
```

Build for production (runs `prisma generate` + `next build`):
```bash
npm run build
```

---

## 📄 License
© 2026 Zakiah Mosaics Studio. All Rights Reserved.
