# PSG — Premium Sports Gear E-Commerce

Modern full-stack e-commerce platform built with **Next.js 16 (App Router)** and **Supabase**.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16.2.6 (App Router + Turbopack) |
| Language | TypeScript (strict) |
| Database | PostgreSQL via Supabase |
| Auth | Supabase Auth (email/password) |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Utilities | clsx + tailwind-merge |

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # REST API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── orders/        # Order management
│   │   ├── products/      # Product catalog
│   │   ├── wishlist/      # User wishlist
│   │   └── admin/         # Admin API (stats, products, orders, users)
│   ├── account/           # User account page
│   ├── admin/             # Admin dashboard (products, orders, users)
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Multi-step checkout
│   ├── login/             # Authentication page
│   ├── product/[id]/      # Product detail
│   ├── shop/              # Product listing with filters
│   ├── proxy.ts           # Middleware (Next.js 16 — auth guard for /admin)
│   ├── layout.tsx         # Root layout
│   ├── client-layout.tsx  # Client providers wrapper
│   ├── globals.css        # Global styles
│   ├── error.tsx          # Error boundary
│   ├── loading.tsx        # Loading state
│   ├── not-found.tsx      # 404 page
│   ├── sitemap.ts         # Dynamic sitemap
│   └── robots.ts          # Robots.txt
├── components/
│   ├── admin/             # Admin components (Table, Modal, ProductForm, etc.)
│   ├── cart/              # Cart components
│   ├── home/              # Homepage components
│   ├── layout/            # Navbar, Footer
│   ├── shop/              # Shop & product detail
│   └── ui/                # Reusable UI components
├── lib/
│   ├── supabase/          # Supabase clients (client, server, service-role, middleware)
│   ├── cart-context.tsx   # Cart state (React Context + localStorage)
│   ├── auth-context.tsx   # Auth state (React Context + Supabase)
│   ├── constants.ts       # Site-wide constants
│   ├── admin.ts           # Admin role verification
│   ├── admin-products.ts  # Product validation
│   └── utils.ts           # Helpers (cn, formatPrice)
└── types/
    ├── index.ts           # Profile, shared types
    ├── admin.ts           # Admin types (AdminStats, OrderWithProfileAndItems)
    ├── product.ts         # Product & CartItem types
    ├── order.ts           # Order & OrderItem types
    └── profile.ts         # Profile types
```

## Features

### Storefront
- **Product Catalog** — Browse, filter by category, search, sort by price/newest
- **Product Detail** — Size/color selection, add to cart, wishlist toggle, share
- **Shopping Cart** — Add/remove/update items, localStorage persistence
- **User Authentication** — Register, login, session management (Supabase Auth)
- **Checkout** — 3-step flow: Shipping → Review → Payment → Order confirmation
- **Account Dashboard** — Profile view, order history with line items
- **Wishlist** — Save favorite products (requires login)
- **Responsive Design** — Mobile-first with Tailwind CSS
- **SEO** — Dynamic metadata, sitemap.xml, robots.txt

### Admin Panel (`/admin`)
- **Dashboard** — Stats overview (users, products, orders, revenue)
- **Products** — CRUD manage products (create, edit, delete, search)
- **Orders** — View orders, filter by status, update order status
- **Users** — View/search users, manage roles (admin/user promotion)

## Getting Started

### Prerequisites

- Node.js 20+
- Yarn (or npm)

### Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
```

### Install & Run

```bash
yarn install
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

### Database Setup

```bash
# Seed products
npx tsx supabase/seed.ts
```

### Create Admin Account

1. Register a user at `/login`
2. In Supabase Dashboard → SQL Editor, run:
   ```sql
   UPDATE profiles SET role = 'admin' WHERE email = 'your@email.com';
   ```
3. Log in again — access `/admin/dashboard`

## API Endpoints

### Public / User

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | List products (`?category=`, `?search=`, `?sort=`) |
| GET | `/api/products/[id]` | Product detail |
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| POST | `/api/auth/logout` | Sign out |
| GET | `/api/auth/me` | Current user info |
| GET | `/api/orders` | User's orders |
| POST | `/api/orders` | Create order (checkout) |
| GET | `/api/orders/[id]` | Order detail |
| GET | `/api/wishlist` | User's wishlist |
| POST | `/api/wishlist` | Add to wishlist |
| DELETE | `/api/wishlist?product_id=` | Remove from wishlist |

### Admin (requires admin role)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/stats` | Dashboard statistics |
| GET | `/api/admin/products` | List all products |
| POST | `/api/admin/products` | Create product |
| PUT | `/api/admin/products/[id]` | Update product |
| DELETE | `/api/admin/products/[id]` | Delete product |
| GET | `/api/admin/orders` | List orders (`?status=`, `?userId=`) |
| PATCH | `/api/admin/orders/[id]` | Update order status |
| GET | `/api/admin/users` | List users (`?search=`) |
| GET | `/api/admin/users/[id]` | User detail with orders |
| PATCH | `/api/admin/users/[id]` | Update user role |

## Build

```bash
yarn build
yarn start
```

## Troubleshooting

### Dev server hangs or gets killed

```bash
# Clear stale cache and restart
rm -rf .next
yarn dev
```

If the issue persists, try webpack instead of Turbopack:

```bash
yarn dev --webpack
```
