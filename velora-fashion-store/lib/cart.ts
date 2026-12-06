import { products } from "@/lib/products";
import type { CartLine } from "@/lib/store";

export function calculateCartSubtotal(lines: CartLine[]) {
  return lines.reduce((subtotal, line) => {
    const product = products.find((item) => item.id === line.productId);
    return subtotal + (product?.price ?? 0) * line.quantity;
  }, 0);
}

export function calculateShipping(subtotal: number) {
  return subtotal === 0 || subtotal >= 3000 ? 0 : 120;
}
