import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import api from "../api/axios";
import ProductCard from "../components/ProductCard";

import type { Product, PaginatedResponse } from "../types";

export default function Category() {

  const { slug } = useParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    setLoading(true);

    api.get(
      `/store/products/?category__slug=${encodeURIComponent(slug || "")}`
    )
      .then((response) => {
        const data = response.data as PaginatedResponse<Product>;
        setProducts(data.results);
      })
      .catch(console.error)
      .finally(() => setLoading(false));

  }, [slug]);

  const title = slug
    ?.split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <main className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16">

      <p className="text-xs tracking-[4px] text-gray-500">
        NOIR PARIS COLLECTION
      </p>

      <h1 className="text-5xl font-serif mt-5 mb-12">
        {title}
      </h1>

      {loading ? (
        <p className="py-20 text-center">Loading collection...</p>
      ) : products.length ? (

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      ) : (
        <p className="py-20 text-center text-gray-500">
          No products available in this collection yet.
        </p>
      )}

    </main>
  );
}