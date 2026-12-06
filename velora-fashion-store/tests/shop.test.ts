import { describe, expect, it } from "vitest";
import { products } from "@/lib/products";
import { calculateCartSubtotal, calculateShipping } from "@/lib/cart";
import { store, addToCart, setQuantity, toggleWishlist, removeFromCart, clearCart, MAX_CART_QUANTITY } from "@/lib/store";

describe("store shopping operations", () => {
  it("merges duplicate cart variants and updates quantity", () => {
    store.dispatch(clearCart());
    store.dispatch(addToCart({ productId: 1, quantity: 1, size: "M", color: "#242424" }));
    store.dispatch(addToCart({ productId: 1, quantity: 2, size: "M", color: "#242424" }));
    expect(store.getState().shop.cart[0].quantity).toBe(3);

    store.dispatch(setQuantity({ productId: 1, size: "M", color: "#242424", quantity: 5 }));
    expect(store.getState().shop.cart[0].quantity).toBe(5);
  });

  it("removes cart variants and toggles wishlist IDs", () => {
    store.dispatch(clearCart());
    store.dispatch(toggleWishlist(2));
    expect(store.getState().shop.wishlist).toContain(2);
    store.dispatch(toggleWishlist(2));
    expect(store.getState().shop.wishlist).not.toContain(2);

    store.dispatch(addToCart({ productId: 2, quantity: 1, size: "S", color: "#ded2c5" }));
    store.dispatch(removeFromCart({ productId: 2, size: "S", color: "#ded2c5" }));
    expect(store.getState().shop.cart).toHaveLength(0);
  });

  it("rejects invalid variants and clamps quantities", () => {
    store.dispatch(clearCart());
    store.dispatch(addToCart({ productId: 999, quantity: 1, size: "M", color: "#242424" }));
    store.dispatch(addToCart({ productId: 1, quantity: 0, size: "M", color: "#242424" }));
    store.dispatch(addToCart({ productId: 1, quantity: 999, size: "M", color: "#242424" }));
    expect(store.getState().shop.cart).toHaveLength(1);
    expect(store.getState().shop.cart[0].quantity).toBe(MAX_CART_QUANTITY);

    store.dispatch(setQuantity({ productId: 1, size: "M", color: "#242424", quantity: 999 }));
    expect(store.getState().shop.cart[0].quantity).toBe(MAX_CART_QUANTITY);
  });

  it("does not store wishlist IDs outside the catalogue", () => {
    store.dispatch(clearCart());
    store.dispatch(toggleWishlist(999999));
    expect(store.getState().shop.wishlist).not.toContain(999999);
  });
});

describe("catalogue and totals", () => {
  it("provides a complete and unique expanded catalogue", () => {
    expect(products.length).toBeGreaterThanOrEqual(20);
    expect(new Set(products.map(product=>product.slug)).size).toBe(products.length);
    expect(new Set(products.map(product=>product.id)).size).toBe(products.length);
  });
  it("filters products by category and search text", () => {
    const result = products.filter((product) =>
      product.category === "Women" &&
      product.name.toLowerCase().includes("coat")
    );
    expect(result.map((product) => product.slug)).toEqual(["tailored-wool-coat"]);
  });

  it("calculates subtotal and delivery threshold", () => {
    const subtotal = calculateCartSubtotal([
      { productId: 1, quantity: 1, size: "M", color: "#242424" },
      { productId: 8, quantity: 2, size: "S", color: "#f4f0e9" },
    ]);
    expect(subtotal).toBe(4470);
    expect(calculateShipping(subtotal)).toBe(0);
    expect(calculateShipping(1000)).toBe(120);
  });
});
