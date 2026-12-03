# Paradise Nursery

A React + Redux Toolkit plant shop built with Vite. Browse plants in three categories, add them to a cart, change quantities, and review the total.

## Features

- Landing page with a background image and a **Get Started** button
- About Us section with the company's mission, vision, values, and contact details
- Product listing: 3 categories, 6 plants each, with image, description, and price
- **Add to Cart** button that disables once a plant is in the cart
- Navbar with Home, Plants, and a cart icon showing the total quantity
- Shopping cart: per-item and total cost, `+` / `-` buttons (`-` at 1 removes the plant), Delete, Continue Shopping, and Checkout ("Coming Soon")
- The cart is saved in the browser, so it survives a page refresh

## Project structure

```
index.html
public/images/paradise-nursery-bg.svg
src/
  main.jsx            app entry, Redux Provider
  App.jsx             landing page and page switching
  App.css             landing page background image
  store.js            Redux store (with cart persistence)
  CartSlice.jsx       addItem, removeItem, updateQuantity reducers
  CartSlice.test.js   unit tests for the reducers
  ProductList.jsx     product listing page and navbar
  CartItem.jsx        shopping cart page
  plantImage.js       plant illustrations as SVG data URIs
  components/AboutUs.jsx
```

## Run locally

```bash
npm install
npm run dev     # start the dev server
npm test        # run the reducer tests
npm run build   # production build
```
