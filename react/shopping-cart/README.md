# 🌸 Bloom

A cozy front-end shopping cart demo built with React — browse products, filter by category, and manage a persistent cart, all backed by a public product API.

![Home page](src/assets/screenshots/homePage.png)
![Shop page](src/assets/screenshots/shopPage.png)
![Cart page](src/assets/screenshots/cartPage.png)

## Features

- **Home page** with a hero section and category shortcuts (Clothes, Audio, Wearables, Accessories)
- **Shop page** that fetches live products from [Fake Store API](https://fakestoreapi.com/), with a category filter dropdown
- **Cart page** showing each item's icon, unit price, an editable quantity stepper, line total, and a remove button, plus a running order total
- **Persistent cart** — items, quantities, and prices survive a page refresh (stored in `localStorage`)
- **Global cart counter** in the navbar that updates live as items are added or removed
- **Responsive layout** — adapts across desktop, tablet, and mobile, including a collapsible mobile nav menu
- **Empty cart state** and a custom 404 error page

## Tech Stack

- **React** (function components + hooks)
- **React Router** for client-side routing
- **Context API** for global cart state (`CartContext`)
- **CSS Modules** for scoped, component-level styling
- **Fake Store API** as the product data source
- **Vite** as the build tool / dev server

## Project Structure

```
src/
├── assets/                # Icons and images
├── components/
│   ├── cartItem/          # Row shown in the cart page
│   ├── category/          # Category card on the home page
│   ├── emptyCart/         # Empty state for the cart page
│   ├── footer/
│   ├── logo/
│   ├── navbar/            # Includes responsive mobile menu
│   └── product/           # Product card shown on the shop page
├── context/
│   └── CartContext.jsx    # Cart state, persisted to localStorage
├── pages/
│   ├── Cart/
│   ├── Error/
│   ├── Home/
│   └── Shop/
├── utils/
│   └── fakeStoreApi.js    # Helper for fetching a single product by id
├── colors.module.css      # Shared design tokens (colors, shared layout container)
├── App.jsx                # Layout shell: navbar + page outlet + footer
├── App.css
├── index.css
├── main.jsx
└── routes.jsx             # Route definitions
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd bloom

# Install dependencies
npm install
```

### Running locally

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the next available port).

### Building for production

```bash
npm run build
```

## How the Cart Works

Cart state lives in `CartContext`, exposed to the whole app via `useCart()`:

- `cartItems` — array of `{ id, name, price, image, quantity }`
- `numOfItems` — total quantity across all items, shown as the badge in the navbar
- `addToCart(item)` — adds a new item or increases quantity if it already exists
- `updateQuantity(id, quantity)` — sets an item's quantity directly (used by the +/− stepper)
- `removeFromCart(id)` — removes an item entirely

On every change, the cart is saved to `localStorage` under the key `bloom-cart`, and reloaded from there on app start — so refreshing the page never clears what's in the cart.

## Pages

| Route     | Description                                              |
|-----------|-----------------------------------------------------------|
| `/`       | Home page with hero banner and category shortcuts        |
| `/shop`   | Browse all products, filter by category, add to cart     |
| `/cart`   | Review cart items, adjust quantities, remove items        |
| `*`       | Custom 404 page for unmatched routes                      |

## Notes

- This is a learning project — there is no backend, authentication, or checkout flow. The cart persists per-browser via `localStorage`, not per-account.
- Product data comes entirely from the public [Fake Store API](https://fakestoreapi.com/), so prices, images, and categories are demo data, not real inventory.