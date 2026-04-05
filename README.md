# Focus Scorecard

A daily accountability app built for people with ADHD and busy minds — track what matters, log your time, build streaks, and stay on course without the overwhelm of rigid systems.

## Tech Stack

- **Next.js** (App Router, TypeScript)
- **Prisma** with `@prisma/adapter-pg` (PostgreSQL driver)
- **Supabase** (PostgreSQL database)
- **Tailwind CSS v4**
- **Framer Motion** for animations
- **Lucide React** for icons

---

## Setup

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Click **New Project** and fill in the details
3. Wait for the project to finish provisioning (~1 minute)

### 2. Get Your Connection Strings

In your Supabase dashboard:

1. Go to **Project Settings → Database → Connection string**
2. Copy the **pooler** URL (port 6543) → `DATABASE_URL`
3. Copy the **direct** URL (port 5432) → `DIRECT_URL`

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://postgres.[ref]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.[ref]:[password]@aws-0-[region].pooler.supabase.com:5432/postgres"

NEXT_PUBLIC_BASE_URL="http://localhost:3000"

NEXT_PUBLIC_SUPABASE_URL="https://[ref].supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
```

### 4. Push the Database Schema

```bash
DATABASE_URL='your-direct-url' npx prisma db push
```

### 5. Start the App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Features

- **Daily Dashboard** — score, goals, time logged, streaks
- **Goals** — with steps, categories, priority levels, and timers
- **Extra-Curriculars** — habit tracking with 7-day rolling history
- **Chores** — deadline-based tasks on a timeline
- **Focus Timer** — floating timer with Lottie ship animation
- **Stats** — weekly overview, charts, and progress history
- **Onboarding** — guided first-run setup
- **6 Themes** — dark, light, purple, orange, amber, charcoal

---

## Scripts

```bash
npm run dev        # Start development server
npm run build      # Production build
npx prisma studio  # Open Prisma Studio (DB GUI)
```

---

## Deployment

Vercel recommended:

1. Push to GitHub
2. Import project at [vercel.com](https://vercel.com)
3. Add environment variables
4. Deploy
