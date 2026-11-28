import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

import api from "../api/axios";
import { imageUrl } from "../components/ProductCard";
import { useCartStore } from "../store/cartStore";

import type { Product, ProductVariant } from "../types";

export default function ProductDetails() {

  const { slug } = useParams();

  const [product, setProduct] = useState<Product | null>(null);

  const [selectedVariant, setSelectedVariant] =
    useState<ProductVariant | null>(null);

  const [selectedImage, setSelectedImage] = useState(0);

  const [message, setMessage] = useState("");

  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {

    api.get(`/store/products/${slug}/`)
      .then((response) => {
        setProduct(response.data);
      })
      .catch(console.error);

  }, [slug]);

  if (!product) {
    return (
      <div className="py-32 text-center">
        Loading product...
      </div>
    );
  }

  const images = product.images;

  const colours = [...new Set(
    product.variants.map((variant) => variant.color)
  )];

  const sizes = [...new Set(
    product.variants
      .filter((variant) =>
        !selectedVariant ||
        variant.color === selectedVariant.color
      )
      .map((variant) => variant.size)
  )];

  const handleAddToCart = () => {

    if (!selectedVariant) {
      setMessage("Please select a size and colour.");
      return;
    }

    try {
      addItem(product, selectedVariant);
      setMessage("Added to your shopping bag.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to add item."
      );
    }
  };

  return (
    <main className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16">

      <div className="grid md:grid-cols-2 gap-12 lg:gap-20">

        <div>

          <div className="bg-[#f5f5f5] aspect-[3/4]">

            {images.length > 0 ? (

              <img
                src={imageUrl(images[selectedImage]?.image)}
                alt={product.name}
                className="w-full h-full object-cover"
              />

            ) : (

              <div className="h-full flex items-center justify-center">
                NOIR PARIS
              </div>

            )}

          </div>

          <div className="flex gap-3 mt-4 overflow-x-auto">

            {images.map((image, index) => (

              <button
                key={image.id}
                onClick={() => setSelectedImage(index)}
                className={`w-20 aspect-[3/4] border ${
                  selectedImage === index
                    ? "border-black"
                    : "border-transparent"
                }`}
              >

                <img
                  src={imageUrl(image.image)}
                  alt={image.alt_text || product.name}
                  className="w-full h-full object-cover"
                />

              </button>

            ))}

          </div>

        </div>

        <div className="py-5">

          <p className="text-xs tracking-[4px] text-gray-500">
            {product.category.name.toUpperCase()}
          </p>

          <h1 className="text-4xl font-serif mt-5">
            {product.name}
          </h1>

          <div className="flex items-center gap-4 mt-6">

            <span className="text-xl font-medium">
              ₹{product.effective_price.toLocaleString("en-IN")}
            </span>

            {product.discount_percentage > 0 && (
              <span className="line-through text-gray-400">
                ₹{Number(product.price).toLocaleString("en-IN")}
              </span>
            )}

          </div>

          <p className="text-sm leading-8 text-gray-500 mt-8">
            {product.description}
          </p>

          <div className="mt-10">

            <p className="text-xs tracking-[2px] font-semibold mb-5">
              SELECT COLOUR
            </p>

            <div className="flex flex-wrap gap-3">

              {colours.map((color) => {

                const active = selectedVariant?.color === color;

                return (
                  <button
                    key={color}
                    onClick={() => {
                      const next = product.variants.find(
                        (variant) =>
                          variant.color === color &&
                          variant.is_active !== false &&
                          variant.stock > 0
                      );

                      setSelectedVariant(next || null);
                      setMessage("");
                    }}
                    className={`px-5 py-3 border text-xs ${
                      active
                        ? "border-black bg-black text-white"
                        : "border-gray-300"
                    }`}
                  >
                    {color}
                  </button>
                );
              })}

            </div>

          </div>

          <div className="mt-10">

            <p className="text-xs tracking-[2px] font-semibold mb-5">
              SELECT SIZE
            </p>

            <div className="flex flex-wrap gap-3">

              {sizes.map((size) => {

                const variant = product.variants.find(
                  (item) =>
                    item.size === size &&
                    item.color === selectedVariant?.color &&
                    item.is_active &&
                    item.stock > 0
                );

                return (
                  <button
                    key={size}
                    disabled={!variant}
                    onClick={() => {
                      setSelectedVariant(variant || null);
                      setMessage("");
                    }}
                    className={`w-12 h-12 border text-xs ${
                      selectedVariant?.size === size
                        ? "bg-black text-white border-black"
                        : "border-gray-300"
                    } disabled:opacity-30 disabled:cursor-not-allowed`}
                  >
                    {size}
                  </button>
                );
              })}

            </div>

          </div>

          <p className="text-xs text-gray-500 mt-6">
            {selectedVariant
              ? `${selectedVariant.stock} available`
              : "Select a colour and size"}
          </p>

          <button
            onClick={handleAddToCart}
            disabled={!selectedVariant || selectedVariant.stock < 1}
            className="w-full mt-8 bg-black text-white py-5 text-xs tracking-[3px] flex justify-center items-center gap-3 disabled:bg-gray-400"
          >
            <ShoppingBag size={17} />
            ADD TO BAG
          </button>

          {message && (
            <p className="text-sm text-center mt-4">
              {message}
            </p>
          )}

          <div className="border-t mt-10 pt-6 text-sm text-gray-500 leading-8">
            <p>• Secure online payments</p>
            <p>• Delivery across India</p>
            <p>• Product availability subject to stock</p>
          </div>

        </div>

      </div>

    </main>
  );
}