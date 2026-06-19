import { renderHook, act } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { CartProvider, useCart } from "./cart-context";
import type { ReactNode } from "react";

function wrapper({ children }: { children: ReactNode }) {
  return <CartProvider>{children}</CartProvider>;
}

const product1 = { id: "moringa", name: "Moringa Leaf Powder", price: 9.99, image: "/moringa.png" };
const product2 = { id: "turmeric", name: "Turmeric Powder", price: 8.99, image: "/turmeric.png" };

describe("useCart", () => {
  it("starts with an empty cart", () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    expect(result.current.items).toEqual([]);
    expect(result.current.totalItems).toBe(0);
    expect(result.current.totalPrice).toBe(0);
  });

  it("throws when used outside CartProvider", () => {
    expect(() => renderHook(() => useCart())).toThrow(
      "useCart must be used within a CartProvider"
    );
  });

  it("adds a product to the cart", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => result.current.addToCart(product1));

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0]).toEqual({ ...product1, quantity: 1 });
    expect(result.current.totalItems).toBe(1);
    expect(result.current.totalPrice).toBeCloseTo(9.99);
  });

  it("increments quantity when adding the same product twice", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => result.current.addToCart(product1));
    act(() => result.current.addToCart(product1));

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].quantity).toBe(2);
    expect(result.current.totalItems).toBe(2);
    expect(result.current.totalPrice).toBeCloseTo(19.98);
  });

  it("adds multiple distinct products", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => result.current.addToCart(product1));
    act(() => result.current.addToCart(product2));

    expect(result.current.items).toHaveLength(2);
    expect(result.current.totalItems).toBe(2);
    expect(result.current.totalPrice).toBeCloseTo(18.98);
  });

  it("removes a product from the cart", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => result.current.addToCart(product1));
    act(() => result.current.addToCart(product2));
    act(() => result.current.removeFromCart("moringa"));

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].id).toBe("turmeric");
  });

  it("removeFromCart with non-existent id is a no-op", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => result.current.addToCart(product1));
    act(() => result.current.removeFromCart("nonexistent"));

    expect(result.current.items).toHaveLength(1);
  });

  it("updates quantity of an existing item", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => result.current.addToCart(product1));
    act(() => result.current.updateQuantity("moringa", 5));

    expect(result.current.items[0].quantity).toBe(5);
    expect(result.current.totalItems).toBe(5);
    expect(result.current.totalPrice).toBeCloseTo(49.95);
  });

  it("removes item when quantity is set below 1", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => result.current.addToCart(product1));
    act(() => result.current.updateQuantity("moringa", 0));

    expect(result.current.items).toHaveLength(0);
    expect(result.current.totalItems).toBe(0);
  });

  it("computes correct totals with mixed quantities", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => result.current.addToCart(product1));
    act(() => result.current.addToCart(product2));
    act(() => result.current.updateQuantity("moringa", 3));
    act(() => result.current.updateQuantity("turmeric", 2));

    expect(result.current.totalItems).toBe(5);
    expect(result.current.totalPrice).toBeCloseTo(3 * 9.99 + 2 * 8.99);
  });
});
