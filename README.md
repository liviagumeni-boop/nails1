# Bloom & Buff Nail Studio — Full Stack Website

A nail salon website with services/pricing, a design gallery ("models"), and a live booking
system. React (Vite) front end, Node/Express back end, Prisma ORM.

Ships configured with local SQLite so it runs instantly with zero setup. Swapping to Supabase
Postgres is a one-line change (see below) — the code itself doesn't change at all.

## Folder structure

```
nail-salon/
  server/     Express API + Prisma schema, seed data
  client/     React (Vite) front end
```

## 1. Run the backend

```bash
cd server
npm install
npx prisma migrate dev --name init   # creates dev.db (SQLite) and tables
npm run seed                         # loads sample services + gallery
npm run dev                          # starts API on http://localhost:4000
```

## 2. Run the frontend

```bash
cd client
npm install
npm run dev                          # starts site on http://localhost:5173
```

The frontend calls the API at `http://localhost:4000` (see `client/src/api.js`). Open
http://localhost:5173 in your browser.

## Switching to Supabase (Postgres) instead of SQLite

You don't need to touch any application code — only the Prisma datasource.

1. Create a project at https://supabase.com and grab your connection string
   (Project Settings → Database → Connection string → "URI", use the "Transaction" pooler
   string for serverless or the direct string for local dev).
2. In `server/.env`, replace the `DATABASE_URL` line with your Supabase URL, e.g.:
   ```
   DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.xxxx.supabase.co:5432/postgres"
   ```
3. In `server/prisma/schema.prisma`, change the datasource provider from `sqlite` to
   `postgresql`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
4. Re-run the migration against the new database:
   ```bash
   cd server
   npx prisma migrate dev --name init
   npm run seed
   ```

That's it — every route, model and query works identically on Postgres.

## What's included

- **Services & pricing** — manicure/pedicure/enhancement menu, pulled from the database,
  grouped by category, editable via `prisma/seed.js` or directly in the DB.
- **Gallery ("models")** — a set of nail-design looks with name, description and image, also
  DB-backed.
- **Booking** — a form (name, email, phone, service, date, time, notes) that POSTs to
  `/api/bookings`, checks for a same-day/time double-booking, and stores the request. A
  confirmation screen shows on success.
- **Contact / hours / location** section on the home page.

## API routes

| Method | Route                | Description                          |
|--------|-----------------------|--------------------------------------|
| GET    | /api/services         | List all services, grouped by category |
| GET    | /api/gallery           | List gallery/design entries          |
| GET    | /api/bookings/availability?date=YYYY-MM-DD | Taken time slots for a date |
| POST   | /api/bookings          | Create a booking request             |

## Design

Warm light-beige palette with a dusty terracotta-rose accent, a soft sage highlight, and
espresso text — built around the idea of a manicure "drying rack" as the visual motif (see the
curved swatch shapes in the nav and section dividers).
