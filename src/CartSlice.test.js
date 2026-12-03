import { describe, it, expect } from "vitest";
import reducer, { addItem, removeItem, updateQuantity } from "./CartSlice.jsx";

const fern = { name: "Fern", image: "img", cost: 10 };
const mint = { name: "Mint", image: "img", cost: 5 };
const empty = { items: [] };

describe("CartSlice", () => {
  it("addItem adds a new plant with quantity 1", () => {
    const state = reducer(empty, addItem(fern));
    expect(state.items).toEqual([{ ...fern, quantity: 1 }]);
  });

  it("addItem increases quantity for a plant already in the cart", () => {
    let state = reducer(empty, addItem(fern));
    state = reducer(state, addItem(fern));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(2);
  });

  it("removeItem removes only the named plant", () => {
    let state = reducer(empty, addItem(fern));
    state = reducer(state, addItem(mint));
    state = reducer(state, removeItem("Fern"));
    expect(state.items.map((i) => i.name)).toEqual(["Mint"]);
  });

  it("updateQuantity sets the quantity", () => {
    let state = reducer(empty, addItem(fern));
    state = reducer(state, updateQuantity({ name: "Fern", quantity: 4 }));
    expect(state.items[0].quantity).toBe(4);
  });

  it("updateQuantity with 0 or less removes the plant", () => {
    let state = reducer(empty, addItem(fern));
    state = reducer(state, updateQuantity({ name: "Fern", quantity: 0 }));
    expect(state.items).toHaveLength(0);
  });

  it("updateQuantity ignores plants that are not in the cart", () => {
    const state = reducer(empty, updateQuantity({ name: "Ghost", quantity: 3 }));
    expect(state.items).toHaveLength(0);
  });
});
