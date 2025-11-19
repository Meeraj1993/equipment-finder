# Equipment Finder — MVP (Custom Development Option B)

This is a **Minimal Viable Product** for an equipment marketplace built with Next.js.  
It uses **file-based JSON storage** (data in `/data/*.json`) so you can run it locally without a database — suitable for a fast prototype or handing to a developer as a reference.

## Features (MVP)
- User register & login (basic JWT, bcrypt - for demo only)
- Post equipment listings (images are stored as local uploads)
- Post requirement requests
- Browse & search listings
- Simple dashboard for users
- Admin endpoints (basic)

## Run locally (Linux / macOS / WSL)
1. Install Node.js v18+ and npm.
2. From project root:
```bash
npm install
npm run dev
```
3. Open http://localhost:3000

## Notes for production / next steps
- Replace file-based storage with PostgreSQL / Prisma or MongoDB.
- Add proper file uploads handling (S3) and image validation.
- Harden authentication, use refresh tokens, HTTPS.
- Add tests, CI/CD, and deploy to Vercel / DigitalOcean App Platform / AWS.

