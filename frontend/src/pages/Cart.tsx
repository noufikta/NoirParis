
import { Link } from "react-router-dom";
import { Trash2, ShoppingBag, ArrowLeft } from "lucide-react";

import { useCartStore } from "../store/cartStore";
import { imageUrl } from "../components/ProductCard";

export default function Cart() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const getTotal = useCartStore((state) => state.getTotal);
  const getItemCount = useCartStore((state) => state.getItemCount);

  const subtotal = getTotal();
  const itemCount = getItemCount();

  const formatPrice = (price: number) =>
    `₹${price.toLocaleString("en-IN")}`;

  if (items.length === 0) {
    return (
      <main className="min-h-[70vh] flex flex-col justify-center items-center px-6 text-center">
        <ShoppingBag size={42} strokeWidth={1} />

        <h1 className="text-4xl font-serif mt-7">
          Your Shopping Bag
        </h1>

        <p className="text-gray-500 mt-4 text-sm">
          Your bag is currently empty.
        </p>

        <Link
          to="/shop"
          className="bg-black text-white px-12 py-5 mt-9 text-xs tracking-[3px] hover:bg-gray-800 transition"
        >
          DISCOVER COLLECTION
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-[1250px] mx-auto px-5 md:px-8 py-16">

      <div className="mb-12">
        <p className="text-xs tracking-[4px] text-gray-500">
          NOIR PARIS / YOUR SELECTION
        </p>

        <h1 className="text-4xl md:text-5xl font-serif mt-4">
          Shopping Bag
        </h1>

        <p className="text-sm text-gray-500 mt-3">
          {itemCount} {itemCount === 1 ? "item" : "items"} in your bag
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr_370px] gap-14">

        {/* CART ITEMS */}

        <section className="space-y-8">

          {items.map((item) => {
            const productImage = item.product.images?.[0]?.image;

            return (
              <article
                key={item.variant.id}
                className="flex gap-5 md:gap-8 border-b border-gray-200 pb-8"
              >

                <div className="w-28 h-36 md:w-40 md:h-48 bg-gray-100 shrink-0">
                  {productImage && (
                    <img
                      src={imageUrl(productImage)}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                <div className="flex-1 flex flex-col">

                  <div className="flex justify-between gap-3">
                    <div>
                      <h2 className="text-base md:text-lg font-medium">
                        {item.product.name}
                      </h2>

                      <p className="text-xs text-gray-500 mt-2">
                        {item.variant.color} / Size {item.variant.size}
                      </p>
                    </div>

                    <p className="font-medium text-sm whitespace-nowrap">
                      {formatPrice(
                        item.product.effective_price * item.quantity
                      )}
                    </p>
                  </div>

                  <p className="text-sm mt-4">
                    {formatPrice(item.product.effective_price)} each
                  </p>

                  <div className="flex items-center gap-4 mt-auto pt-5">

                    <div className="flex items-center border border-gray-300">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.variant.id,
                            item.quantity - 1
                          )
                        }
                        className="px-3 py-2 hover:bg-gray-100"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>

                      <span className="px-3 text-sm">
                        {item.quantity}
                      </span>

                      <button
                        disabled={item.quantity >= item.variant.stock}
                        onClick={() =>
                          updateQuantity(
                            item.variant.id,
                            item.quantity + 1
                          )
                        }
                        className="px-3 py-2 hover:bg-gray-100 disabled:opacity-30"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.variant.id)}
                      className="text-gray-500 hover:text-black flex items-center gap-2 text-xs"
                    >
                      <Trash2 size={15} />
                      REMOVE
                    </button>

                  </div>

                  <p className="text-xs text-gray-400 mt-3">
                    {item.variant.stock} available in stock
                  </p>

                </div>

              </article>
            );
          })}

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs tracking-widest hover:underline"
          >
            <ArrowLeft size={15} />
            CONTINUE SHOPPING
          </Link>

        </section>

        {/* ORDER SUMMARY */}

        <aside className="border border-gray-200 p-7 h-fit">

          <h2 className="text-xl font-serif mb-8">
            Order Summary
          </h2>

          <div className="flex justify-between text-sm">
            <span>Subtotal ({itemCount} items)</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <div className="flex justify-between text-sm mt-5">
            <span>Shipping</span>
            <span className="text-gray-500">
              Calculated at checkout
            </span>
          </div>

          <div className="border-t border-gray-200 mt-8 pt-6 flex justify-between font-semibold">
            <span>Estimated Total</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <Link
            to="/checkout"
            className="block text-center bg-black text-white py-5 mt-8 text-xs tracking-[2px] hover:bg-gray-800 transition"
          >
            PROCEED TO CHECKOUT
          </Link>

          <p className="text-xs text-center text-gray-500 mt-5">
            Secure online payments through Razorpay.
          </p>

          <p className="text-[10px] text-center tracking-widest text-gray-400 mt-7">
            NOIR PARIS — REFINED EVERYDAY LUXURY
          </p>

        </aside>

      </div>

    </main>
  );
}
