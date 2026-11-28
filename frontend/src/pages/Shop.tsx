import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import api from "../api/axios";
import ProductCard from "../components/ProductCard";

import type { Product, PaginatedResponse } from "../types";

export default function Shop() {

  const [products, setProducts] = useState<Product[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [ordering, setOrdering] = useState(
    searchParams.get("ordering") || "-created_at"
  );

  const [loading, setLoading] = useState(true);


useEffect(() => {
  setLoading(true);

  const params = new URLSearchParams();

  if (search) params.set("search", search);
  if (ordering) params.set("ordering", ordering);

  setSearchParams(params, { replace: true });

  api.get(`/store/products/?${params.toString()}`)
    .then((response) => {
      const data = response.data;

      const productList = Array.isArray(data)
        ? data
        : Array.isArray(data?.results)
          ? data.results
          : [];

      setProducts(productList);
      console.log("SHOP API RESPONSE:", response.data);
      console.log("SHOP PRODUCTS:", productList);
    })
    .catch((error) => {
      console.error("Shop products error:", error);
      setProducts([]);
    })
    .finally(() => setLoading(false));

}, [search, ordering]);


  return (
    <main className="max-w-[1500px] mx-auto px-6 lg:px-12 py-16">

      <div className="mb-14">

        <p className="text-xs tracking-[5px] text-gray-500">
          NOIR PARIS COLLECTION
        </p>

        <h1 className="text-5xl font-serif mt-4">
          Shop All
        </h1>

        <p className="text-sm text-gray-500 mt-4">
          Discover our collection of contemporary essentials.
        </p>

      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-between mb-10">

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="border border-gray-300 px-4 py-3 text-sm sm:w-80 outline-none focus:border-black"
        />

        <select
          value={ordering}
          onChange={(e) => setOrdering(e.target.value)}
          className="border border-gray-300 px-4 py-3 text-sm bg-white"
        >
          <option value="-created_at">Newest arrivals</option>
          <option value="price">Price: Low to High</option>
          <option value="-price">Price: High to Low</option>
          <option value="name">Name: A to Z</option>
        </select>

      </div>

      {loading ? (
        <p className="py-20 text-center">Loading products...</p>
      ) : products.length ? (

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      ) : (

        <p className="py-20 text-center text-gray-500">
          No products found.
        </p>

      )}

    </main>
  );
}