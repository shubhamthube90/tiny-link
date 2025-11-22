# TinyLink - Starter (Full)

This is a complete starter implementation for the TinyLink take-home assignment.

## Quick start

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (see `.env.example`) and set `DATABASE_URL` and `NEXT_PUBLIC_BASE_URL`.

3. Generate Prisma client and run migration:
```bash
npx prisma generate
npx prisma migrate dev --name init
```

4. Run development server:
```bash
npm run dev
```

## Routes & APIs (required by autograder)

- `GET /healthz` → `{ "ok": true, "version": "1.0" }`
- `POST /api/links` → create a link (409 if code exists)
- `GET /api/links` → list all links
- `GET /api/links/:code` → single link stats
- `DELETE /api/links/:code` → delete a link
- `GET /:code` → redirect (302) to target URL, increments clicks

Codes must match `/^[A-Za-z0-9]{6,8}$/`.

See project files for implementation details.
