import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistState {
  productIds: number[];
  toggleWishlist: (id: number) => void;
  isWishlisted: (id: number) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      productIds: [],

      toggleWishlist: (id) => {
        const exists = get().productIds.includes(id);

        set({
          productIds: exists
            ? get().productIds.filter((item) => item !== id)
            : [...get().productIds, id],
        });
      },

      isWishlisted: (id) =>
        get().productIds.includes(id),
    }),
    {
      name: "noir-wishlist",
    }
  )
);