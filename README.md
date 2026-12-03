# CodeCraftHub

A small React + Vite site for CodeCraftHub, a learning management platform. It includes an About Us page (`src/components/AboutUs.jsx`) with the company's mission, vision, values, stats, and contact details.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Build

```bash
npm run build
```

## Structure

```
index.html
src/
  main.jsx
  App.jsx
  index.css
  components/AboutUs.jsx
```

## Paradise Nursery plant shop

- `src/CartSlice.jsx` – Redux slice with the `addItem`, `removeItem` and `updateQuantity` reducers
- `src/ProductList.jsx` – product listing page (3 categories, 6 plants each, Add to Cart, navbar with cart count)
- `src/CartItem.jsx` – shopping cart page (quantity +/-, delete, per-item and total cost, Continue Shopping, Checkout)
- `src/store.js` – Redux store
