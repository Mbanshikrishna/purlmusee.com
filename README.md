# Purl Musee

A premium handmade-crochet storefront built with Next.js 15, TypeScript, Tailwind, Framer Motion, Prisma/PostgreSQL, NextAuth, Razorpay and Cloudinary-ready environment configuration.

## Run locally

1. Install Node.js 20.9+.
2. Copy `.env.example` to `.env` and fill in your service credentials.
3. Run `npm install`, then `npx prisma migrate dev` and `npm run dev`.

## Deploy on EC2

Deployment files for `purlmusee.com` are in [`deploy/`](./deploy).

Stack:

- Next.js app on port `3000`
- `systemd` service for process management
- `nginx` reverse proxy for `purlmusee.com`
- `certbot` for HTTPS

Quick path:

1. Point the `A` record for `purlmusee.com` to your EC2 public IP.
2. Run `sudo bash deploy/scripts/bootstrap-ubuntu.sh` on the instance.
3. Create `/etc/purlmusee/purlmusee.env` with production values.
4. Run `npm install`, `npx prisma migrate deploy`, and `npm run build`.
5. Enable `deploy/systemd/purlmusee.service`.
6. Enable `deploy/nginx/purlmusee.com.conf`.
7. Run `sudo certbot --nginx -d purlmusee.com -d www.purlmusee.com`.

See [`deploy/README.md`](./deploy/README.md) for the full checklist.

## Included routes

- `/` — responsive animated storefront
- `/shop` — searchable/filterable catalogue
- `/products/[id]` — product detail page
- `/custom-order` — custom commission form
- `/cart`, `/checkout`, `/dashboard`, `/admin`

The Razorpay server endpoint is at `/api/payments/order`. Connect the form submissions to Prisma and Cloudinary signed uploads before enabling production payments.
