import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import api from "../api/axios";
import ProductCard from "../components/ProductCard";

import type { Product } from "../types";

export default function Home() {

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);


useEffect(() => {
  api.get("/store/products/?is_featured=true")
    .then((response) => {
      const data = response.data;

      const productList = Array.isArray(data)
        ? data
        : Array.isArray(data?.results)
          ? data.results
          : [];

      setProducts(productList);
    })
    .catch((error) => {
      console.error("Failed to load products:", error);
      setProducts([]);
    })
    .finally(() => setLoading(false));
}, []);


  return (
    <main>

      <section className="relative min-h-[650px] bg-[#171717] text-white flex items-center">

        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1800"
            alt="NOIR PARIS fashion campaign"
            className="w-full h-full object-cover opacity-55"
          />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto w-full px-8 lg:px-20 py-24">

          <p className="text-xs tracking-[6px] mb-8">
            THE NEW COLLECTION
          </p>

          <h1 className="text-5xl md:text-8xl font-serif leading-tight max-w-3xl">
            LESS,
            <br />
            BUT BETTER.
          </h1>

          <p className="mt-8 text-sm text-gray-200 max-w-md leading-7">
            Discover contemporary essentials designed
            for modern everyday living.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-10 bg-white text-black px-10 py-4 text-xs tracking-[3px] hover:bg-gray-200 transition"
          >
            EXPLORE COLLECTION
          </Link>

        </div>

      </section>

      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 py-24">

        <div className="text-center mb-14">

          <p className="text-xs tracking-[5px] text-gray-500">
            CURATED FOR YOU
          </p>

          <h2 className="text-4xl font-serif mt-4">
            Featured Collection
          </h2>

        </div>

        {loading ? (
          <p className="text-center text-gray-500">
            Loading collection...
          </p>
        ) : products.length > 0 ? (

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12">

            {products.slice(0, 8).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

        ) : (
          <p className="text-center text-gray-500">
            Our collection is coming soon.
          </p>
        )}

        <div className="text-center mt-16">

          <Link
            to="/shop"
            className="border border-black px-10 py-4 text-xs tracking-[3px] hover:bg-black hover:text-white transition"
          >
            VIEW ALL PRODUCTS
          </Link>

        </div>

      </section>

      <section className="grid md:grid-cols-2">

        <div className="min-h-[450px] bg-[#eae8e3] flex flex-col justify-center items-center text-center p-10">

          <p className="text-xs tracking-[4px]">
            EVERYDAY ESSENTIALS
          </p>

          <h2 className="text-5xl font-serif mt-6">
            The Art of Simplicity
          </h2>

          <Link
            to="/shop"
            className="mt-8 border-b border-black pb-2 text-xs tracking-[3px]"
          >
            DISCOVER MORE
          </Link>

        </div>

        <div className="min-h-[450px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200"
            alt="Contemporary fashion editorial"
            className="w-full h-full object-cover"
          />
        </div>

      </section>

    </main>
  );
}