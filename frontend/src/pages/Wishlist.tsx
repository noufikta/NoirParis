import { useEffect, useState } from "react";

import api from "../api/axios";
import ProductCard from "../components/ProductCard";

import { useWishlistStore } from "../store/wishlistStore";

import type { Product } from "../types";

export default function Wishlist() {

  const ids = useWishlistStore((state) => state.productIds);

  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {

    api.get("/store/products/")
      .then((response) => {

        const allProducts: Product[] = response.data.results;

        setProducts(
          allProducts.filter((product) =>
            ids.includes(product.id)
          )
        );

      })
      .catch(console.error);

  }, [ids]);

  return (
    <main className="max-w-[1400px] mx-auto px-6 py-16">

      <h1 className="text-4xl font-serif mb-12">
        My Wishlist
      </h1>

      {products.length ? (

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      ) : (

        <p className="text-gray-500 py-16 text-center">
          Your wishlist is empty.
        </p>

      )}

    </main>
  );
}