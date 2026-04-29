# OptimaHomes — Complete Setup Guide

> Everything you need to go from a fresh clone to a live production deployment.

---

## Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Supabase (PostgreSQL Database)](#2-supabase-postgresql-database)
3. [Cloudinary (Image Storage)](#3-cloudinary-image-storage)
4. [Google OAuth](#4-google-oauth)
5. [Auth.js Secret](#5-authjs-secret)
6. [Environment Variables](#6-environment-variables)
7. [Prisma Migrations](#7-prisma-migrations)
8. [Local Development](#8-local-development)
9. [Vercel Deployment](#9-vercel-deployment)
10. [First Admin User](#10-first-admin-user)
11. [Adding Your First Property](#11-adding-your-first-property)
12. [Useful Commands](#12-useful-commands)

---

## 1. Prerequisites

Make sure you have these installed locally:

| Tool | Version | Download |
|------|---------|----------|
| Node.js | 20+ | https://nodejs.org |
| npm | 10+ | (bundled with Node) |
| Git | any | https://git-scm.com |

Accounts you'll need (all free tiers work):

- [Supabase](https://supabase.com) — PostgreSQL database
- [Cloudinary](https://cloudinary.com) — image storage & transformation
- [Google Cloud Console](https://console.cloud.google.com) — OAuth credentials
- [Vercel](https://vercel.com) — deployment platform

---

## 2. Supabase (PostgreSQL Database)

### Step 1 — Create a project

1. Go to [supabase.com](https://supabase.com) → **New Project**
2. Choose your organisation, give it a name (e.g. `optimahomes`)
3. Set a **strong database password** — save it somewhere safe
4. Choose region: `West EU` or the region closest to Rwanda

### Step 2 — Get your connection strings

After project creation:

1. Go to **Project Settings** → **Database**
2. Scroll to **Connection string** section
3. Switch to the **URI** tab

You need **two** URLs:

**Transaction URL** (for the app — uses PgBouncer connection pooling):
```
postgresql://postgres.[REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true
```

**Direct URL** (for Prisma migrations — bypasses pooler):
```
postgresql://postgres.[REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres
```

> **Important:** The `6543` port uses PgBouncer (required for Vercel serverless). The `5432` port is direct (required for `prisma migrate`).

Copy both into your `.env.local`:
```env
DATABASE_URL="postgresql://postgres.[REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.[REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres"
```

---

## 3. Cloudinary (Image Storage)

### Step 1 — Create an account

1. Go to [cloudinary.com](https://cloudinary.com) → **Sign Up Free**
2. Complete the form — choose **Web** as your use case

### Step 2 — Get your credentials

From the **Dashboard**:

| Variable | Where to find it |
|----------|-----------------|
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | "Cloud name" on dashboard |
| `CLOUDINARY_API_KEY` | "API Key" on dashboard |
| `CLOUDINARY_API_SECRET` | "API Secret" on dashboard (click to reveal) |

### Step 3 — Create an Upload Preset (for client-side uploads)

1. Go to **Settings** → **Upload** → scroll to **Upload presets**
2. Click **Add upload preset**
3. Set **Preset name**: `optimahomes_unsigned`
4. Set **Signing Mode**: `Unsigned`
5. Under **Folder**, type: `optimahomes/properties`
6. Under **Transformations** → add: `w_1200,h_800,c_fill,q_auto,f_auto`
7. Click **Save**

Add to your `.env.local`:
```env
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"
CLOUDINARY_UPLOAD_PRESET="optimahomes_unsigned"
```

---

## 4. Google OAuth

### Step 1 — Create a Google Cloud project

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Click the project dropdown → **New Project**
3. Name it `OptimaHomes` → **Create**

### Step 2 — Enable Google OAuth API

1. Go to **APIs & Services** → **OAuth consent screen**
2. Select **External** → **Create**
3. Fill in:
   - App name: `OptimaHomes`
   - User support email: your email
   - Developer contact: your email
4. Click **Save and Continue** through the scopes screen (no changes needed)
5. Add test users if needed → **Save**

### Step 3 — Create OAuth credentials

1. Go to **APIs & Services** → **Credentials**
2. Click **Create Credentials** → **OAuth client ID**
3. Application type: **Web application**
4. Name: `OptimaHomes Web`
5. Under **Authorized redirect URIs**, add:
   - `http://localhost:3000/api/auth/callback/google` (development)
   - `https://your-app.vercel.app/api/auth/callback/google` (production — use your actual Vercel URL)
6. Click **Create**

Copy the Client ID and Client Secret:
```env
AUTH_GOOGLE_ID="your-client-id.apps.googleusercontent.com"
AUTH_GOOGLE_SECRET="your-client-secret"
```

---

## 5. Auth.js Secret

Generate a secure random secret:

```bash
# On Linux/Mac:
openssl rand -base64 32

# On Windows PowerShell:
[Convert]::ToBase64String((1..32 | ForEach-Object { [byte](Get-Random -Max 256) }))
```

Add to `.env.local`:
```env
AUTH_SECRET="the-generated-string"
AUTH_URL="http://localhost:3000"
```

For production, `AUTH_URL` should be your Vercel URL:
```env
AUTH_URL="https://your-app.vercel.app"
```

---

## 6. Environment Variables

Create a `.env.local` file in the project root (never commit this file):

```env
# ======================================================
# DATABASE
# ======================================================
DATABASE_URL="postgresql://postgres.[REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.[REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres"

# ======================================================
# AUTH.JS
# ======================================================
AUTH_SECRET="your-generated-secret"
AUTH_URL="http://localhost:3000"

# ======================================================
# GOOGLE OAUTH
# ======================================================
AUTH_GOOGLE_ID="your-client-id.apps.googleusercontent.com"
AUTH_GOOGLE_SECRET="your-client-secret"

# ======================================================
# CLOUDINARY
# ======================================================
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"
CLOUDINARY_UPLOAD_PRESET="optimahomes_unsigned"

# ======================================================
# APP
# ======================================================
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_WHATSAPP_NUMBER="+250780605880"
```

---

## 7. Prisma Migrations

Once your `.env.local` is set up with the `DIRECT_URL` pointing to Supabase:

```bash
# Generate the Prisma client
npx prisma generate

# Push the schema to Supabase (creates all tables)
npx prisma db push

# (Optional) Open Prisma Studio to view/edit data in browser
npx prisma studio
```

> **Note:** Use `prisma db push` for the initial setup. For production schema changes, use `prisma migrate dev` to create a migration file, then `prisma migrate deploy` in CI.

---

## 8. Local Development

```bash
# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll see the animated splash screen, then the homepage.

---

## 9. Vercel Deployment

### Step 1 — Connect repository

1. Go to [vercel.com](https://vercel.com) → **New Project**
2. Import from GitHub: `tuyisengeaurele/optimahomes`
3. Framework preset: **Next.js** (auto-detected)
4. Root directory: `.` (default)

### Step 2 — Add environment variables

In Vercel project settings → **Environment Variables**, add all variables from your `.env.local`:

| Key | Example Value |
|-----|--------------|
| `DATABASE_URL` | `postgresql://...?pgbouncer=true` |
| `DIRECT_URL` | `postgresql://...:5432/postgres` |
| `AUTH_SECRET` | `your-generated-secret` |
| `AUTH_URL` | `https://your-app.vercel.app` |
| `AUTH_GOOGLE_ID` | `xxx.apps.googleusercontent.com` |
| `AUTH_GOOGLE_SECRET` | `your-secret` |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | `your-cloud-name` |
| `CLOUDINARY_API_KEY` | `your-key` |
| `CLOUDINARY_API_SECRET` | `your-secret` |
| `CLOUDINARY_UPLOAD_PRESET` | `optimahomes_unsigned` |
| `NEXT_PUBLIC_APP_URL` | `https://your-app.vercel.app` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `+250780605880` |

> **Tip:** Variables starting with `NEXT_PUBLIC_` must be set in Vercel for client-side access.

### Step 3 — Add a Build Command override

In Vercel project settings → **Build & Development Settings**:

- **Build Command**: `npx prisma generate && next build`
- **Output Directory**: `.next` (default)
- **Install Command**: `npm install` (default)

### Step 4 — Deploy

Click **Deploy**. Vercel will:
1. Install dependencies
2. Run `prisma generate` (creates the Prisma client)
3. Build Next.js
4. Deploy to edge

### Step 5 — Update Google OAuth redirect URI

After deployment, go back to Google Cloud Console → **Credentials** → your OAuth client and add:
```
https://your-actual-vercel-url.vercel.app/api/auth/callback/google
```

### Step 6 — Run migrations on production database

```bash
# Set DIRECT_URL to your production Supabase URL, then:
npx prisma db push
```

Or set up a Vercel deployment hook to run this automatically.

---

## 10. First Admin User

After your first deployment, promote yourself to admin:

### Option A — Via Prisma Studio (easiest)

```bash
npx prisma studio
```

1. Open `http://localhost:5555`
2. Click the **User** table
3. Find your account
4. Change `role` from `USER` to `ADMIN`
5. Click **Save**

### Option B — Via Supabase SQL Editor

In Supabase → **SQL Editor**, run:

```sql
UPDATE users
SET role = 'ADMIN'
WHERE email = 'your-email@example.com';
```

---

## 11. Adding Your First Property

Once you're an ADMIN:

1. Sign in to the app
2. Visit `/admin/properties`
3. Click **Add Property**
4. Fill in title, description, price, location, type, bedrooms/bathrooms
5. Upload images (they go to Cloudinary automatically)
6. Toggle **Featured** to show it on the homepage
7. Click **Publish**

---

## 12. Useful Commands

```bash
# Development
npm run dev                 # Start dev server on :3000
npm run build               # Production build
npm run start               # Start production server

# Prisma
npx prisma generate         # Regenerate Prisma client after schema changes
npx prisma db push          # Push schema changes to DB (no migration file)
npx prisma migrate dev      # Create a migration file + apply
npx prisma migrate deploy   # Apply pending migrations (use in CI/CD)
npx prisma studio           # Open visual DB browser on :5555
npx prisma db seed          # Run seed file (if configured)

# Utilities
npm run lint                # ESLint check
```

---

## Architecture Overview

```
optimahomes/
├── prisma/
│   └── schema.prisma          # Database schema (10 models)
├── public/
│   └── optimahomeslogo.png    # Brand logo
├── src/
│   ├── app/
│   │   ├── (auth)/            # Login, Signup, Forgot Password
│   │   ├── admin/             # Admin dashboard (ADMIN role only)
│   │   ├── api/               # REST API routes
│   │   ├── buy/               # Properties for sale
│   │   ├── dashboard/         # User dashboard
│   │   ├── properties/[slug]/ # Property detail page
│   │   ├── rent/              # Properties for rent
│   │   ├── about/             # About page
│   │   ├── contact/           # Contact page
│   │   ├── faq/               # FAQ page
│   │   ├── layout.tsx         # Root layout (Navbar, Footer, Splash)
│   │   └── page.tsx           # Homepage
│   ├── components/
│   │   ├── home/              # Homepage sections
│   │   ├── layout/            # Navbar, Footer, Splash, WhatsApp
│   │   ├── properties/        # PropertyCard, Inquiry Form, Similar
│   │   ├── search/            # PropertyFilters
│   │   └── ui/                # Button, Input, Select, Badge
│   ├── lib/
│   │   ├── auth.ts            # NextAuth v5 config
│   │   ├── cloudinary.ts      # Cloudinary helpers
│   │   ├── prisma.ts          # Prisma singleton
│   │   ├── utils.ts           # cn(), formatPrice(), WhatsApp URLs
│   │   └── validations/       # Zod schemas
│   ├── middleware.ts           # Route guards + rate limiting
│   ├── store/                 # Zustand stores (UI, search, favorites)
│   └── types/                 # TypeScript types + NextAuth extensions
└── .env.example               # Environment variable template
```

---

## Brand Colors Reference

| Token | Hex | Usage |
|-------|-----|-------|
| `--navy` | `#0D2137` | Primary dark, navbar, headings |
| `--navy-light` | `#1A3558` | Hover states, gradients |
| `--royal` | `#1A56E8` | CTAs, links, active states |
| `--royal-light` | `#4A7FF5` | Accents, gradient ends |
| `--royal-dark` | `#1244C7` | Button hover |
| `--sky` | `#DBEAFE` | Light blue backgrounds, badges |

---

*Generated for OptimaHomes — tuyisengeaurele/optimahomes*
