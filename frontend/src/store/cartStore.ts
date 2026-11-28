
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product, ProductVariant } from "../types";

interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

interface CartState {
  items: CartItem[];

  addItem: (product: Product, variant: ProductVariant) => void;
  removeItem: (variantId: number) => void;
  updateQuantity: (variantId: number, quantity: number) => void;
  clearCart: () => void;

  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, variant) => {
        if (!variant.is_active) {
          throw new Error("This variant is unavailable.");
        }

        if (variant.stock < 1) {
          throw new Error("This item is out of stock.");
        }

        const existing = get().items.find(
          (item) => item.variant.id === variant.id
        );

        if (existing) {
          if (existing.quantity >= variant.stock) {
            throw new Error("Maximum available stock reached.");
          }

          set({
            items: get().items.map((item) =>
              item.variant.id === variant.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          set({
            items: [
              ...get().items,
              { product, variant, quantity: 1 },
            ],
          });
        }
      },

      removeItem: (variantId) => {
        set({
          items: get().items.filter(
            (item) => item.variant.id !== variantId
          ),
        });
      },

      updateQuantity: (variantId, quantity) => {
        const item = get().items.find(
          (item) => item.variant.id === variantId
        );

        if (!item) return;

        if (quantity < 1) {
          get().removeItem(variantId);
          return;
        }

        set({
          items: get().items.map((item) =>
            item.variant.id === variantId
              ? {
                  ...item,
                  quantity: Math.min(quantity, item.variant.stock),
                }
              : item
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      getTotal: () =>
        get().items.reduce(
          (total, item) =>
            total + item.product.effective_price * item.quantity,
          0
        ),

      getItemCount: () =>
        get().items.reduce(
          (total, item) => total + item.quantity,
          0
        ),
    }),

    {
      name: "noir-shopping-cart",
    }
  )
);
