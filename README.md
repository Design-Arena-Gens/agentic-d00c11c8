# Elite Electronics

Elite Electronics is a full-stack e-commerce experience for browsing and purchasing the latest phones, laptops, audio gear, and accessories. The project ships with a React (Vite) storefront, Express + MongoDB API, JWT-based authentication, shopping cart, checkout flow with Stripe integration, and an admin dashboard for catalog management.

## Tech Stack

- **Frontend:** React 18, Vite, React Router, Zustand contexts, custom CSS (light + dark themes)
- **Backend:** Express, Mongoose, JWT auth, Stripe checkout, serverless-ready for Vercel
- **Deployment:** Configured for Vercel (`@vercel/node` for the API, `@vercel/static-build` for the client)

## Getting Started

```bash
# install root dependencies (Express, Mongoose, etc.)
npm install

# install client dependencies and start Vite dev server
cd client
npm install
npm run dev
```

### Environment

Copy `.env.example` to `.env` and update values:

```
MONGODB_URI=your-mongodb-connection-string
MONGODB_DB=elite-electronics
JWT_SECRET=super-secret-key
STRIPE_SECRET_KEY=sk_live_or_test_key
CLIENT_URL=http://localhost:5173
```

When developing locally, run the API using Vercel Dev or a simple server export:

```bash
# from the project root
vercel dev
```

This spins up the Express API at `http://localhost:3000` and serves the static client build.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Runs the React storefront (from `client/`) |
| `npm run build` | Builds the Vite app (installs nested deps automatically) |
| `npm run lint` | Runs React linting rules |
| `npm run test` | Placeholder for future Vitest suite |
| `vercel dev` | Runs API + serves static assets locally |

## Deployment

The project includes a `vercel.json` routing config:

- `client/package.json` builds with `@vercel/static-build` (Vite → `dist/`)
- `api/index.js` is deployed as an `@vercel/node` serverless function
- `/api/*` is routed to the Express handler; everything else rewrites to the static SPA

To deploy:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-d00c11c8
```

## Features

- Responsive dark & light UI, hero banners, featured products, categories, search + filters
- Account registration/login (first user auto-promoted to admin)
- Shopping cart, checkout form, Stripe Checkout session bootstrap (mock fallback if Stripe key absent)
- Order history for customers, admin dashboard with metrics and product CRUD, seed helper for demo data

## Testing & Notes

- API endpoints expect a reachable MongoDB instance
- Stripe integration requires `STRIPE_SECRET_KEY`; without it the API responds with a mock success payload
- All authenticated routes rely on HTTP-only JWT cookies; ensure same-site settings are compatible with your domain

Customize styles/components as needed and extend the backend to support inventory, reviews, or fulfillment workflows. Enjoy building with Elite Electronics!
