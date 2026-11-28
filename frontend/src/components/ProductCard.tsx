import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

import type { Product } from "../types";
import { useWishlistStore } from "../store/wishlistStore";

interface Props {
  product: Product;
}

export function imageUrl(path: string | null | undefined) {
  if (!path) return "";

  if (path.startsWith("http")) return path;

  return `${import.meta.env.VITE_API_URL.replace("/api", "")}${path}`;
}

export default function ProductCard({ product }: Props) {

  const toggleWishlist = useWishlistStore(
    (state) => state.toggleWishlist
  );

  const isWishlisted = useWishlistStore(
    (state) => state.isWishlisted(product.id)
  );

  const image = product.images.find(
    (item) => item.is_primary
  ) || product.images[0];

  return (
    <div className="group">

      <div className="relative bg-[#f5f5f5] overflow-hidden aspect-[3/4]">

        <Link to={`/product/${product.slug}`}>

          {image ? (
            <img
              src={imageUrl(image.image)}
              alt={image.alt_text || product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs tracking-widest">
              NOIR PARIS
            </div>
          )}

        </Link>

        {product.discount_percentage > 0 && (
          <span className="absolute top-3 left-3 bg-black text-white text-[10px] px-3 py-2 tracking-widest">
            SALE
          </span>
        )}

        <button
          onClick={() => toggleWishlist(product.id)}
          className="absolute top-3 right-3 bg-white rounded-full p-2"
          aria-label="Toggle wishlist"
        >
          <Heart
            size={17}
            fill={isWishlisted ? "black" : "none"}
          />
        </button>

      </div>

      <div className="pt-4">

        <Link to={`/product/${product.slug}`}>

          <h3 className="text-sm font-medium">
            {product.name}
          </h3>

        </Link>

        <div className="flex items-center gap-3 mt-2">

          <span className="text-sm font-semibold">
            ₹{product.effective_price.toLocaleString("en-IN")}
          </span>

          {product.discount_percentage > 0 && (
            <span className="text-sm line-through text-gray-400">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </span>
          )}

        </div>

        <p className="text-[10px] text-gray-500 tracking-widest mt-2">
          {product.category.name.toUpperCase()}
        </p>

      </div>

    </div>
  );
}