# Deploying

- Push to GitHub.
- Create a Vercel project from the repo.
- Add `DATABASE_URL` and `NEXT_PUBLIC_BASE_URL` environment variables in Vercel settings.
- On first deploy, run Prisma migrations from a safe environment:
  - `npx prisma migrate deploy` (with DATABASE_URL set to production).
