import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./CartSlice.jsx";

const STORAGE_KEY = "paradise-nursery-cart";

// Load a saved cart (if any) so it survives a page refresh
function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    const items = JSON.parse(raw);
    if (!Array.isArray(items)) return undefined;
    const valid = items.filter(
      (item) =>
        item &&
        typeof item.name === "string" &&
        typeof item.cost === "number" &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
    );
    return { cart: { items: valid } };
  } catch {
    return undefined; // storage unavailable or corrupted: start with an empty cart
  }
}

const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  preloadedState: loadCart(),
});

store.subscribe(() => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState().cart.items));
  } catch {
    // ignore storage errors (private mode, quota exceeded)
  }
});

export default store;
