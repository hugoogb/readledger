# 📚 ReadLedger

**ReadLedger** is a book collection tracker for everything on your shelves: novels, manga, comics, light novels and non-fiction.

It helps you understand your collection through **reading progress, spending analysis, and savings insights**.

---

## ✨ Motivation

ReadLedger started from a simple personal need.

While building my **One Piece** collection, I wanted to answer questions like:

- How many volumes do I own?
- Which ones have I read?
- How much money have I spent in total?
- How much have I saved buying second-hand?

Existing tools didn't fully address this workflow, so I built ReadLedger. It started as a manga tracker and now covers every kind of book.

---

## 🚀 Features

- 📚 **Collection management** — Track the books and volumes you own, reading progress, and condition
- 🔍 **Book lookup** — Scan or type an ISBN (Open Library, with Google Books as a fallback)
- 🗂️ **Series import** — Add a whole manga series with its volumes and cover art from MangaDex
- 💰 **Spending analytics** — Monitor total spending, savings, and average price
- 📊 **Statistics dashboard** — Visual breakdowns by publisher, store, status, and condition
- 📋 **Wishlist** — Track books you want to buy with estimated cost
- ⚡ **Bulk operations** — Mark multiple volumes as owned or read at once
- 📥 **CSV import/export** — Back up or migrate your collection data
- 🎨 **Dark/light theme** — System-aware with manual toggle

---

## 🧠 Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Server Components, Server Actions)
- **UI:** [React 19](https://react.dev/) + [Tailwind CSS 4](https://tailwindcss.com/)
- **Database:** PostgreSQL (self-hosted)
- **Auth:** passwordless email codes (custom, see `lib/auth/`)
- **ORM:** [Prisma 7](https://www.prisma.io/)
- **Validation:** [Zod 4](https://zod.dev/)
- **Charts:** [Recharts](https://recharts.org/)
- **Language:** TypeScript

---

## 🏗️ Architecture

```
app/                    # Next.js App Router pages and layouts
actions/                # Server actions (thin wrappers: auth → validate → service → revalidate)
services/               # Business logic layer (testable, framework-agnostic)
components/             # React components (UI primitives, forms, charts, modals)
lib/                    # Shared utilities (auth, cache, errors, logger, validations, book APIs)
hooks/                  # Custom React hooks
utils/                  # Pure utility functions (currency, date formatting)
__tests__/              # Vitest test suite
```

Key design decisions:
- **Service layer** separates business logic from Next.js concerns (auth, caching, revalidation)
- **Custom error classes** (`NotFoundError`, `UnauthorizedError`, `ValidationError`) for consistent error handling
- **Structured JSON logging** via `lib/logger.ts`
- **In-memory TTL cache** for book API responses
- **Security headers** (CSP, HSTS, X-Frame-Options) applied via `proxy.ts` middleware
- **Rate limiting** on mutation actions (30 requests/min per user)

---

## 🌐 Live Application

👉 https://readledger.app

---

## 💻 Repository

👉 https://github.com/hugoogb/readledger

---

## 🛠️ Local Development

### 1️⃣ Clone the repository

```bash
git clone https://github.com/hugoogb/readledger.git
cd readledger
```

### 2️⃣ Install dependencies

```bash
pnpm install
```

### 3️⃣ Configure environment variables

```bash
cp .env.example .env
```

Set `DATABASE_URL` and `DIRECT_URL` to a local Postgres and `AUTH_SECRET` to a random key (`openssl rand -base64 48`). `BREVO_API_KEY` is optional in development: without it, login codes are printed to the server log instead of emailed.

### 4️⃣ Database setup

```bash
pnpm db:migrate
pnpm db:generate
```

### 5️⃣ Start development server

```bash
pnpm dev
```

### 🧪 Running tests

```bash
pnpm test          # Watch mode
pnpm test:run      # Single run
```

---

## 📊 Project Goals

ReadLedger is designed to evolve into:

- A richer analytics platform for collectors
- Advanced statistics & visualizations
- Improved UX & performance

---

## 🤝 Contributions

Feedback, ideas, and contributions are welcome.
If you'd like to improve ReadLedger:

1. Fork the repo
2. Create a feature branch
3. Open a pull request

---

## 📄 License

MIT
