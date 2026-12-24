<div align="center">

<img src="public/logo.png" alt="Dentosi logo" width="80" />

# Dentosi AI

**An AI-powered dental assistant: voice consultations, dentist booking, and an admin console for running the practice.**

![Next.js](https://img.shields.io/badge/Next.js-16.5-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?logo=postgresql&logoColor=white)
![Clerk](https://img.shields.io/badge/Auth-Clerk-6C47FF?logo=clerk&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

![Dentosi landing page](screenshots/landing-hero.png)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Screenshots](#screenshots)
- [Pages and Functionality](#pages-and-functionality)
- [User Roles and Permissions](#user-roles-and-permissions)
- [Application Workflows](#application-workflows)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Database and Prisma Setup](#database-and-prisma-setup)
- [Authentication and Clerk Configuration](#authentication-and-clerk-configuration)
- [Development](#development)
- [Production Deployment](#production-deployment)
- [Future Improvements](#future-improvements)

---

## Overview

Dentosi is a full-stack Next.js application for dental patients and the practice that serves them.

- **Patients** sign up, book appointments with the practice's dentists in a three-step flow, get a confirmation email, and, on a paid plan, talk to an AI dental assistant by voice.
- **The practice admin** manages the list of doctors (with profile photos), sees every appointment, and marks appointments as completed.

The app uses the Next.js App Router with Cache Components, so pages prerender a static shell and stream in the parts that depend on the signed-in user. Authentication and subscription billing are handled by Clerk. Data lives in PostgreSQL (Neon) and is accessed through Prisma 7. The voice assistant runs on Vapi.

---

## Key Features

| Area | What it does |
| --- | --- |
| 🎙️ **AI voice assistant** | Real-time voice calls with an AI dental assistant (Vapi), with a live transcript of the conversation. Available on the **AI Basic** and **AI Pro** plans. |
| 📅 **Appointment booking** | Three steps: choose a dentist, then an appointment type, date and time, then confirm. Slots that are already booked are disabled. |
| 📧 **Email confirmations** | A branded confirmation email (React Email + Nodemailer over Gmail SMTP) is sent to the patient after each booking. |
| 📊 **Patient dashboard** | Time-of-day greeting, quick actions, visit statistics, and the next upcoming appointment. |
| 🛡️ **Admin console** | Practice statistics, doctor management (add/edit, active/inactive, photo upload), and a table of all appointments with a status toggle. |
| 🖼️ **Doctor photos** | Signed direct-to-Cloudinary uploads with automatic face-centred cropping. Doctors without a photo get a generated DiceBear avatar. |
| 💳 **Subscriptions** | Plan selection and checkout through Clerk Billing's `<PricingTable />`. |
| 🔄 **User sync** | Clerk users are mirrored into the database through a signed webhook, with a client-side fallback for brand-new sign-ups. |
| 📱 **Responsive UI** | Top navigation on tablet and desktop, bottom tab bar on phones. Dark theme throughout. |

---

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components, `proxy.ts`) |
| UI | React 19, [Tailwind CSS 4](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com) on Base UI, [Lucide](https://lucide.dev) icons, [Sonner](https://sonner.emilkowal.ski) toasts |
| Language | TypeScript 5 |
| Authentication and billing | [Clerk](https://clerk.com) (`@clerk/nextjs`), including Clerk Billing |
| Database | PostgreSQL on [Neon](https://neon.tech) |
| ORM | [Prisma 7](https://www.prisma.io) with the Neon driver adapter (`@prisma/adapter-neon`) |
| Data fetching | Server Actions + [TanStack Query 5](https://tanstack.com/query) |
| Voice AI | [Vapi](https://vapi.ai) Web SDK (`@vapi-ai/web`) |
| Email | [React Email](https://react.email) + [Nodemailer](https://nodemailer.com) (Gmail SMTP) |
| Image uploads | [Cloudinary](https://cloudinary.com) (signed uploads) |
| Dates | [date-fns](https://date-fns.org) |
| Linting | ESLint 10 with `eslint-config-next` |

---

## Screenshots

> Screenshots were taken from the app running locally. Pages that need a signed-in account have placeholders until their screenshots are added. See [Screenshots still to add](#screenshots-still-to-add).

### Landing page

| Hero | Mobile |
| --- | --- |
| ![Landing page hero](screenshots/landing-hero.png) | <img src="screenshots/landing-mobile.png" alt="Landing page on mobile" width="260" /> |

| How it works | Features |
| --- | --- |
| ![How it works section](screenshots/landing-how-it-works.png) | ![Ask about anything dental section](screenshots/landing-features.png) |

| Pricing | Call to action |
| --- | --- |
| ![Pricing section](screenshots/landing-pricing.png) | ![Call to action section](screenshots/landing-cta.png) |

### Authentication

| Sign in | Sign up |
| --- | --- |
| ![Clerk sign-in modal](screenshots/auth-sign-in.png) | ![Clerk sign-up modal](screenshots/auth-sign-up.png) |

### Patient dashboard

> 📸 **Screenshot pending.** Save as `screenshots/dashboard.png`, then delete this note and uncomment the image line below it.
<!-- ![Patient dashboard](screenshots/dashboard.png) -->

> 📸 **Screenshot pending.** Save as `screenshots/dashboard-mobile.png` (phone width, shows the bottom tab bar), then delete this note and uncomment the image line below it.
<!-- <img src="screenshots/dashboard-mobile.png" alt="Patient dashboard on mobile" width="260" /> -->

### Appointment booking

> 📸 **Screenshot pending.** Save as `screenshots/appointments-select-dentist.png` (step 1), then delete this note and uncomment the image line below it.
<!-- ![Step 1: select a dentist](screenshots/appointments-select-dentist.png) -->

> 📸 **Screenshot pending.** Save as `screenshots/appointments-choose-time.png` (step 2), then delete this note and uncomment the image line below it.
<!-- ![Step 2: choose type, date and time](screenshots/appointments-choose-time.png) -->

> 📸 **Screenshot pending.** Save as `screenshots/appointments-confirm.png` (step 3), then delete this note and uncomment the image line below it.
<!-- ![Step 3: review and confirm](screenshots/appointments-confirm.png) -->

> 📸 **Screenshot pending.** Save as `screenshots/appointment-confirmed.png` (the success modal shown after booking), then delete this note and uncomment the image line below it.
<!-- ![Appointment confirmed modal](screenshots/appointment-confirmed.png) -->

### Voice assistant

**Without a plan.** This is what any visitor without an AI Basic or AI Pro plan sees. It was captured signed out, so the account menu is missing from the navbar.

![Voice assistant upgrade-required screen](screenshots/voice-upgrade-required.png)

**With an AI Basic or AI Pro plan:**

> 📸 **Screenshot pending.** Save as `screenshots/voice-assistant.png`, then delete this note and uncomment the image line below it.
<!-- ![AI voice assistant](screenshots/voice-assistant.png) -->

### Pro plans

> 📸 **Screenshot pending.** Save as `screenshots/pro-plans.png`, then delete this note and uncomment the image line below it.
<!-- ![Pro plans page](screenshots/pro-plans.png) -->

### Admin console

> 📸 **Screenshot pending.** Save as `screenshots/admin-dashboard.png`, then delete this note and uncomment the image line below it.
<!-- ![Admin dashboard](screenshots/admin-dashboard.png) -->

> 📸 **Screenshot pending.** Save as `screenshots/admin-add-doctor.png` (the "Add New Doctor" dialog), then delete this note and uncomment the image line below it.
<!-- ![Add doctor dialog](screenshots/admin-add-doctor.png) -->

> 📸 **Screenshot pending.** Save as `screenshots/admin-edit-doctor.png` (the "Edit Doctor" dialog), then delete this note and uncomment the image line below it.
<!-- ![Edit doctor dialog](screenshots/admin-edit-doctor.png) -->

#### Screenshots still to add

| File | Page | Sign in as |
| --- | --- | --- |
| `screenshots/dashboard.png` | `/dashboard` | Patient |
| `screenshots/dashboard-mobile.png` | `/dashboard` at phone width | Patient |
| `screenshots/appointments-select-dentist.png` | `/appointments`, step 1 | Patient |
| `screenshots/appointments-choose-time.png` | `/appointments`, step 2 | Patient |
| `screenshots/appointments-confirm.png` | `/appointments`, step 3 | Patient |
| `screenshots/appointment-confirmed.png` | Success modal after booking | Patient |
| `screenshots/voice-assistant.png` | `/voice` | Patient on AI Basic or AI Pro |
| `screenshots/pro-plans.png` | `/pro` | Any signed-in user |
| `screenshots/admin-dashboard.png` | `/admin` | Admin (`ADMIN_EMAIL`) |
| `screenshots/admin-add-doctor.png` | `/admin`, "Add Doctor" dialog | Admin |
| `screenshots/admin-edit-doctor.png` | `/admin`, "Edit Doctor" dialog | Admin |

> **Tip:** blur or crop out personal data before committing screenshots: your name and email in the navbar, profile photos, and patient names and emails in the admin appointments table. The existing screenshots are 1280px wide PNGs.

---

## Pages and Functionality

### Routes at a glance

| Route | Type | Access | Purpose |
| --- | --- | --- | --- |
| `/` | Page | Public (signed-in users are redirected) | Marketing landing page |
| `/dashboard` | Page | Signed in | Patient home |
| `/appointments` | Page | Signed in (booking requires a session) | Book appointments and see upcoming ones |
| `/voice` | Page | AI Basic or AI Pro plan | AI voice assistant |
| `/pro` | Page | Signed in | Choose or manage a subscription plan |
| `/admin` | Page | Admin only | Practice management console |
| `/api/send-appointment-email` | `POST` | Signed in | Sends the booking confirmation email to the signed-in user |
| `/api/webhooks/clerk` | `POST` | Clerk (signature-verified) | Syncs Clerk users into the database |

### `/` Landing page

The public marketing page, built from these sections in order:

1. **Header.** Logo, anchor links (How it Works, Features, Pricing), and **Login** / **Sign Up** buttons that open Clerk's modals. On phones the links collapse into a slide-out sheet.
2. **Hero.** Headline, short description, and two calls to action ("Try voice agent", "Book appointment"). Both open the sign-up modal.
3. **How it works** (`#how-it-works`). Three steps: Ask Questions, Get Expert Advice, Book & Get Care.
4. **Ask about anything dental** (`#features`). Example questions the AI can answer.
5. **Pricing** (`#pricing`). Free, AI Basic ($9/month) and AI Pro ($19/month) cards. These cards are static marketing content. The live plans come from Clerk Billing on `/pro`.
6. **Call to action** and **Footer.**

If a signed-in user opens `/`, they are redirected: the admin goes to `/admin`, everyone else to `/dashboard`.

### `/dashboard` Patient dashboard

Signed-out visitors are redirected to `/`. The page contains:

- **Welcome banner.** A greeting based on the visitor's local time ("Good morning/afternoon/evening, *First name*!").
- **Main actions.** Two cards: **AI Voice Assistant** (→ `/voice`) and **Book Appointment** (→ `/appointments`).
- **Your Dental Health.** Completed visits, total appointments, and "Member since" date, with shortcuts to the assistant and to booking.
- **Next Appointment.** The earliest confirmed appointment from today onward, labelled *Today* or *Upcoming*, with a count of any further upcoming appointments. With none, it shows "No upcoming appointments" and a link to book.

The banner and the two data cards stream in separately behind loading skeletons.

### `/appointments` Book an appointment

A client-side, three-step booking flow with a progress indicator:

| Step | What the patient does |
| --- | --- |
| **1. Select Dentist** | Picks from the practice's **active** doctors. Each card shows photo, specialty, appointment count, phone, and bio. |
| **2. Choose Time** | Picks an appointment type (Regular Checkup, Teeth Cleaning, Consultation, Emergency Visit; each with duration and price), then one of the **next 5 days**, then a time slot (09:00–11:30 and 14:00–16:30, every 30 minutes). Slots already taken for that doctor and date show as **(Booked)** and are disabled. |
| **3. Confirm** | Reviews a summary (doctor, type, date, time, duration, price), then **Confirm Booking** or **Modify Appointment**. |

After a successful booking:

1. The appointment is saved with status `CONFIRMED`.
2. A confirmation email is sent through `/api/send-appointment-email`. If the email fails, the booking still stands and a warning toast is shown.
3. An **Appointment Confirmed!** modal summarises the booking.
4. The form resets.

Below the booking flow, **Your Upcoming Appointments** lists the patient's appointments.

### `/voice` AI voice assistant

Access is checked on the server with Clerk's `has({ plan: "ai_basic" })` or `has({ plan: "ai_pro" })`.

- **Without either plan**, the page shows **Voice Assistant Access Required** with an **Upgrade to Pro** button linking to `/pro`.
- **With a plan**, the page shows:
  - A welcome banner, plus **How to Use** and **Features** cards.
  - The voice widget: an AI card and a user card side by side, with a speaking indicator (*Waiting…*, *Listening…*, *Speaking…*, *Call ended*).
  - A **Start Call / End Call / Call Again** button.
  - A live transcript of the conversation. The transcript is kept in the browser for the current call only and is not saved to the database.

### `/pro` Plans

Signed-out visitors are redirected to `/`. The page shows an "Upgrade to Pro" banner and Clerk Billing's `<PricingTable />`, where users subscribe to a plan or manage their current one. The plans and prices shown here are whatever is configured in the Clerk Dashboard.

### `/admin` Admin console

Signed-out visitors are redirected to `/`, and signed-in non-admins to `/dashboard`.

- **Stats row.** Total doctors, active doctors, total appointments, completed appointments.
- **Doctors Management.** Every doctor with photo, name, specialty, gender, email, phone, appointment count, and an Active/Inactive badge.
  - **Add Doctor** opens a dialog: profile photo, name, specialty, email (all required), plus phone (auto-formatted), gender, and status.
  - **Edit** opens the same form pre-filled.
  - Duplicate emails are rejected with a clear error.
  - Inactive doctors are hidden from the patient booking flow.
- **Recent Appointments.** Every appointment (patient, doctor, date and time, reason, status). Shown as a table on tablet and desktop and as stacked cards on phones. Clicking a status badge toggles it between `CONFIRMED` and `COMPLETED`.

**Doctor photo uploads:**

- Accepted files: JPG, PNG, or WebP, up to 5 MB.
- The browser uploads directly to Cloudinary using a short-lived signature from the server, so the API secret never reaches the client.
- Images are stored in the `dentosi/doctors` folder and served as a 400×400 face-centred crop.
- The server only accepts image URLs from the project's own Cloudinary account.
- Without an uploaded photo, a DiceBear avatar is generated from the doctor's name and gender.

### Navigation

Signed-in pages share a navbar with **Dashboard**, **Appointments**, **Voice**, and **Pro**. The admin also gets an **Admin** link, and the logo takes them to `/admin`.

- **Tablet and desktop:** the links sit in a fixed top bar, together with the Clerk account menu (`<UserButton />`).
- **Phones:** a fixed bottom tab bar holds the links. Appointments is labelled "Bookings" there.

---

## User Roles and Permissions

| Capability | Visitor | Patient (free) | Patient (AI Basic / AI Pro) | Admin |
| --- | :---: | :---: | :---: | :---: |
| View landing page | ✅ | Redirected to dashboard | Redirected to dashboard | Redirected to admin |
| Sign up / sign in | ✅ | – | – | – |
| Patient dashboard | – | ✅ | ✅ | ✅ |
| Book appointments | – | ✅ | ✅ | ✅ |
| Receive confirmation email | – | ✅ | ✅ | ✅ |
| AI voice assistant | – | Upgrade prompt | ✅ | Only with a plan |
| Subscribe / manage plan (`/pro`) | – | ✅ | ✅ | ✅ |
| Admin console | – | – | – | ✅ |
| Add / edit doctors, upload photos | – | – | – | ✅ |
| View all appointments, change status | – | – | – | ✅ |

**How roles are determined:**

- **Admin.** There is exactly one admin role, and it is not stored in the database. A signed-in user is the admin when any of their Clerk email addresses matches `ADMIN_EMAIL` (case-insensitive). See `src/lib/admin.ts`. Doctor creation, doctor editing, and upload signatures all call `requireAdmin()` on the server.
- **Paid plans.** Plan access is read from the Clerk session using the plan keys `ai_basic` and `ai_pro`.

---

## Application Workflows

### Sign-up and user sync

```mermaid
sequenceDiagram
    participant U as User
    participant C as Clerk
    participant A as Dentosi (Next.js)
    participant DB as PostgreSQL

    U->>C: Sign up (modal)
    C-->>A: POST /api/webhooks/clerk (user.created, signed)
    A->>A: verifyWebhook()
    A->>DB: upsert User by clerkId
    U->>A: First page load
    A->>DB: <UserSync /> → syncUser() creates the row if the webhook hasn't arrived yet
```

- `user.created` and `user.updated` upsert the user keyed by `clerkId`. Replays and out-of-order events are safe.
- `user.deleted` **anonymises** the user instead of deleting them, so their appointment history and the admin stats are kept.
- Server code that needs the database user calls `getOrCreateDbUser()`, which creates the row on demand. A brand-new account can therefore book immediately.

### Booking an appointment

1. The patient opens `/appointments` and picks an active dentist.
2. They choose a type, date, and free time slot. Booked slots come from the server for that doctor and date.
3. On **Confirm Booking**, the `bookAppointment` server action creates the appointment as `CONFIRMED`.
4. The client calls `POST /api/send-appointment-email`. The route sends only to the signed-in user's own primary email.
5. A confirmation modal appears. The dashboard's **Next Appointment** card and the admin's appointment list now include the booking.

### Voice consultation

1. A free user opens `/voice`, sees the upgrade screen, and goes to `/pro`.
2. They subscribe to **AI Basic** or **AI Pro** through Clerk Billing.
3. Back on `/voice`, **Start Call** starts a Vapi call with the configured assistant (`NEXT_PUBLIC_VAPI_ASSISTANT_ID`), and the transcript streams into the page.

### Practice administration

1. The admin signs in and is redirected to `/admin`.
2. They add doctors, optionally with a photo, and set each one Active or Inactive. Only active doctors can be booked.
3. They monitor incoming appointments and mark them `COMPLETED` once the visit happens. Completed visits feed the patient's dashboard statistics.

---

## Project Structure

```
dentosi-ai/
├── prisma/
│   └── schema.prisma            # User, Doctor, Appointment models + enums
├── prisma7.config.ts            # Prisma 7 config (schema path, DATABASE_URL)
├── public/                      # Logo and illustrations
├── screenshots/                 # README screenshots
├── src/
│   ├── app/
│   │   ├── page.tsx             # Landing page (/)
│   │   ├── layout.tsx           # Root layout: Clerk, TanStack Query, UserSync, Toaster
│   │   ├── dashboard/           # /dashboard
│   │   ├── appointments/        # /appointments (client-side booking flow)
│   │   ├── voice/               # /voice (plan-gated)
│   │   ├── pro/                 # /pro (Clerk PricingTable)
│   │   ├── admin/               # /admin (admin-gated) + client dashboard
│   │   └── api/
│   │       ├── send-appointment-email/route.ts
│   │       └── webhooks/clerk/route.ts
│   ├── components/
│   │   ├── landing/             # Header, Hero, HowItWorks, WhatToAsk, Pricing, CTA, Footer
│   │   ├── dashboard/           # Welcome, MainActions, DentalHealthOverview, NextAppointment
│   │   ├── appointments/        # Booking steps, progress, confirmation modal
│   │   ├── voice/               # VapiWidget, FeatureCards, ProPlanRequired
│   │   ├── admin/               # Stats, DoctorsManagement, dialogs, image upload, appointments table
│   │   ├── emails/              # React Email confirmation template
│   │   ├── providers/           # TanStack Query provider
│   │   ├── ui/                  # shadcn/ui components
│   │   ├── Navbar.tsx           # Signed-in navigation (top bar + mobile tab bar)
│   │   └── UserSync.tsx         # Client-side fallback user sync
│   ├── hooks/                   # TanStack Query hooks (appointments, doctors)
│   ├── lib/
│   │   ├── actions/             # Server actions: appointments, doctors, users, admin, cloudinary
│   │   ├── admin.ts             # isAdminUser / requireAdmin (ADMIN_EMAIL)
│   │   ├── clerk-user-sync.ts   # Shared Clerk → DB sync logic
│   │   ├── prisma.ts            # Prisma client (Neon adapter)
│   │   ├── mailer.ts            # Nodemailer Gmail transport
│   │   ├── vapi.ts              # Vapi client
│   │   └── utils.ts             # Time slots, appointment types, avatars, formatting
│   ├── generated/prisma/        # Generated Prisma client (git-ignored)
│   └── proxy.ts                 # clerkMiddleware (Next.js 16 proxy)
├── next.config.ts
└── package.json
```

### Data model

| Model | Key fields | Notes |
| --- | --- | --- |
| `User` | `clerkId` (unique), `email` (unique), `firstName`, `lastName`, `phone` | Mirrors the Clerk user. Table `users`. |
| `Doctor` | `name`, `email` (unique), `phone`, `specialty`, `gender`, `imageUrl`, `bio`, `isActive` | Table `doctors`. |
| `Appointment` | `date`, `time`, `duration` (default 30), `status`, `reason`, `notes`, `userId`, `doctorId` | Cascades on user or doctor delete. Table `appointments`. |
| `Gender` | `MALE`, `FEMALE` | |
| `AppointmentStatus` | `CONFIRMED`, `COMPLETED` | |

---

## Getting Started

### Prerequisites

- **Node.js 20.9 or newer** (required by Next.js 16) and npm
- A **PostgreSQL** database. The Prisma client uses the Neon serverless adapter, so a [Neon](https://neon.tech) database is the expected setup.
- A **[Clerk](https://clerk.com)** application, with Billing enabled if you want the paid plans
- A **[Vapi](https://vapi.ai)** account with an assistant configured, for the voice feature
- A **[Cloudinary](https://cloudinary.com)** account, for doctor photos
- A **Gmail** account with an [App Password](https://support.google.com/accounts/answer/185833), for confirmation emails

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Bragosi/dentosi-ai.git
cd dentosi-ai

# 2. Install dependencies
npm install

# 3. Create your environment file and fill in the values (see below)
#    .env* files are git-ignored
touch .env

# 4. Generate the Prisma client and create the database tables
npx prisma generate
npx prisma db push --config prisma7.config.ts

# 5. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

Create a `.env` file in the project root with the following variables. **Never commit real values.** The `.gitignore` already excludes all `.env*` files.

| Variable | Required | Used by | Description |
| --- | :---: | --- | --- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | ✅ | Clerk | Clerk publishable key |
| `CLERK_SECRET_KEY` | ✅ | Clerk | Clerk secret key |
| `CLERK_WEBHOOK_SIGNING_SECRET` | ✅ | `/api/webhooks/clerk` | Signing secret of the Clerk webhook endpoint |
| `DATABASE_URL` | ✅ | Prisma | PostgreSQL connection string, used by the app (Neon adapter) and the Prisma CLI |
| `ADMIN_EMAIL` | ✅ | `src/lib/admin.ts` | Email address of the admin account |
| `NEXT_PUBLIC_VAPI_API_KEY` | ✅ | Voice assistant | Vapi **public** key for the Web SDK |
| `NEXT_PUBLIC_VAPI_ASSISTANT_ID` | ✅ | Voice assistant | ID of the Vapi assistant to call |
| `SMTP_USER` | ✅ | Mailer | Gmail address that sends confirmation emails |
| `SMTP_PASS` | ✅ | Mailer | Gmail App Password for `SMTP_USER` |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | ✅ | Doctor photos | Cloudinary cloud name |
| `NEXT_PUBLIC_CLOUDINARY_API_KEY` | ✅ | Doctor photos | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | ✅ | Doctor photos | Cloudinary API secret (server-only) |
| `NEXT_PUBLIC_APP_URL` | Recommended | Confirmation email | Public base URL of the app, used for the "View My Appointments" link in the email (for example `http://localhost:3000` locally) |

```bash
# .env (names only, fill in your own values)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
CLERK_WEBHOOK_SIGNING_SECRET=
DATABASE_URL=
ADMIN_EMAIL=
NEXT_PUBLIC_VAPI_API_KEY=
NEXT_PUBLIC_VAPI_ASSISTANT_ID=
SMTP_USER=
SMTP_PASS=
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
NEXT_PUBLIC_CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
NEXT_PUBLIC_APP_URL=
```

> Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser. Keep secrets (`CLERK_SECRET_KEY`, `CLOUDINARY_API_SECRET`, `SMTP_PASS`, `CLERK_WEBHOOK_SIGNING_SECRET`, `DATABASE_URL`) in non-public variables only.

---

## Database and Prisma Setup

Dentosi uses **Prisma ORM 7**:

- **Schema:** `prisma/schema.prisma`. The `datasource` block has no `url`; the connection string comes from the config file.
- **Config:** `prisma7.config.ts`. It loads `.env` and passes `DATABASE_URL` to the Prisma CLI.
- **Generated client:** `src/generated/prisma`, which is git-ignored.
- **Runtime client:** `src/lib/prisma.ts`, which creates a `PrismaClient` with the `PrismaNeon` adapter. In development the client is cached on `globalThis` to survive hot reloads.

The config file is named `prisma7.config.ts`, not the default `prisma.config.ts`, so pass it explicitly to commands that connect to the database:

```bash
# Generate the client (also runs automatically in `npm run build`)
npx prisma generate

# Create or update the tables to match the schema
npx prisma db push --config prisma7.config.ts

# Browse the data
npx prisma studio --config prisma7.config.ts
```

> The repository has no `prisma/migrations` folder; the schema is applied with `db push`. To move to versioned migrations, run `npx prisma migrate dev --config prisma7.config.ts --name init`.

The database starts empty. Sign in as the admin and add doctors from `/admin` before patients can book.

---

## Authentication and Clerk Configuration

1. **Create a Clerk application** and copy the publishable and secret keys into `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`.
2. **Sign-in methods.** Sign-in and sign-up use Clerk's modal components (`<SignInButton mode="modal">` / `<SignUpButton mode="modal">`), so whatever methods you enable in the Clerk Dashboard appear automatically. Every user needs an **email address**: the database requires one, and the sync rejects users without one.
3. **Admin account.** Set `ADMIN_EMAIL` to the email of the account that should manage the practice, then sign up with that email.
4. **Webhook (user sync):**
   - In the Clerk Dashboard → **Webhooks**, add an endpoint at `https://<your-domain>/api/webhooks/clerk`.
   - Subscribe to `user.created`, `user.updated` and `user.deleted`.
   - Copy the endpoint's signing secret into `CLERK_WEBHOOK_SIGNING_SECRET`.
   - To receive webhooks locally, expose port 3000 with a tunnel (for example ngrok) and use the tunnel URL.
   - Without the webhook, users are still created on first visit by the `<UserSync />` fallback, but profile updates and deletions won't sync.
5. **Billing (voice access):**
   - Enable **Clerk Billing** and create two plans with the keys **`ai_basic`** and **`ai_pro`**. These exact keys are what `/voice` checks.
   - Users subscribe on `/pro` through `<PricingTable />`.
6. **Route protection.** `src/proxy.ts` runs `clerkMiddleware()` without protecting any routes, which keeps the webhook reachable. Each page enforces its own access on the server (redirects in `/dashboard`, `/pro` and `/admin`; the plan check in `/voice`).

---

## Development

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server with Turbopack at `http://localhost:3000` |
| `npm run build` | `prisma generate` followed by `next build` |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

Notes for contributors:

- **Next.js 16 conventions apply.** Middleware lives in `src/proxy.ts`, and `cacheComponents` is enabled in `next.config.ts`. Any component that reads the Clerk session or the database at request time must render inside a `<Suspense>` boundary, as the existing pages do.
- **Data flow.** Server-side data access is done in Server Actions (`src/lib/actions`). Client components call them through TanStack Query hooks in `src/hooks`.
- **Images.** `next/image` is configured for `images.unsplash.com`, `api.dicebear.com`, `img.clerk.com` and `res.cloudinary.com`, with `unoptimized: true`.
- **Agent skills.** The repository includes Prisma agent skills in `.agents/`, `.claude/` and `.windsurf/` for AI coding assistants.

---

## Production Deployment

The app is a standard Next.js project and deploys to [Vercel](https://vercel.com) without extra configuration.

1. Push the repository to GitHub and **import it in Vercel**, or run `vercel` from the project root with the [Vercel CLI](https://vercel.com/docs/cli).
2. **Add every environment variable** from the table above in *Project → Settings → Environment Variables*. Set `NEXT_PUBLIC_APP_URL` to your production URL.
3. **Build command:** the default `npm run build` already runs `prisma generate` before `next build`.
4. **Database:** apply the schema to the production database once:
   ```bash
   DATABASE_URL="<production-url>" npx prisma db push --config prisma7.config.ts
   ```
5. **Clerk for production:**
   - Create a production instance and use its keys.
   - Add your domain.
   - Point the webhook at `https://<your-domain>/api/webhooks/clerk` and update `CLERK_WEBHOOK_SIGNING_SECRET`.
   - Recreate the `ai_basic` and `ai_pro` Billing plans in the production instance.
6. **Cloudinary and Vapi:** check that the production keys and assistant ID are set. Doctor photo uploads only accept images from the configured Cloudinary cloud.

Other Node.js hosts work too: run `npm run build` followed by `npm run start` with the same environment variables.

---

## Future Improvements

These ideas come from gaps visible in the current code:

- **Patient-side rescheduling and cancellation.** The `AppointmentStatus` enum only has `CONFIRMED` and `COMPLETED`, and the confirmation modal and email tell patients to contact the practice to reschedule.
- **Configurable availability.** Time slots and the 5-day booking window are hard-coded in `src/lib/utils.ts`, and appointment types and prices are hard-coded in `APPOINTMENT_TYPES`. Storing them per doctor in the database would allow real schedules.
- **Saved voice transcripts.** Transcripts exist only in the browser during a call.
- **Use the `notes`, `bio` and `duration` fields.** They exist in the schema but are not set through the UI. Doctors' `bio` falls back to a default text, and appointment `duration` always uses the default of 30.
- **Appointment reminders.** The landing page lists "Appointment reminders", but only a booking confirmation email is implemented.
- **Versioned migrations.** Replace `db push` with `prisma migrate` for safer production schema changes.
- **Automated tests.** The project currently has no test suite.

---

<div align="center">

© 2026 Dentosi. Built for real people with real dental questions.

</div>
