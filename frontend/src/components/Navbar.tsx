import { Link, NavLink } from "react-router-dom";
import {
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
} from "lucide-react";

import { useState } from "react";
import { useCartStore } from "../store/cartStore";
import { useAuthStore } from "../store/authStore";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const cartItems = useCartStore((state) => state.items);

  const user = useAuthStore((state) => state.user);

  const links = [
    { name: "NEW ARRIVALS", path: "/shop" },
    { name: "T-SHIRTS", path: "/category/t-shirts" },
    { name: "SHIRTS", path: "/category/casual-shirts" },
    { name: "JEANS", path: "/category/jeans" },
  ];

  return (
    <>
      <div className="bg-black text-white text-center py-2 text-[10px] tracking-[3px]">
        COMPLIMENTARY SHIPPING ON ORDERS ABOVE ₹2,499
      </div>

      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">

        <div className="max-w-[1500px] mx-auto px-5 lg:px-12">

          <div className="h-20 flex items-center justify-between">

            <button
              className="lg:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
            >
              {menuOpen ? <X /> : <Menu />}
            </button>

            <nav className="hidden lg:flex items-center gap-7">
              {links.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className="text-[10px] tracking-[2px] hover:text-gray-500"
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            <Link to="/" className="absolute left-1/2 -translate-x-1/2">
              <span className="text-3xl font-serif tracking-[8px] font-bold">
                NOIR
              </span>
              <span className="block text-center text-[9px] tracking-[6px]">
                PARIS
              </span>
            </Link>

            <div className="flex items-center gap-5 ml-auto">

              <Link to="/wishlist" aria-label="Wishlist">
                <Heart size={19} />
              </Link>

              <Link
                to={user ? "/account" : "/login"}
                aria-label="Account"
              >
                <User size={19} />
              </Link>

              <Link to="/cart" className="relative" aria-label="Shopping cart">
                <ShoppingBag size={19} />

                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-black text-white rounded-full w-4 h-4 flex items-center justify-center text-[9px]">
                    {cartItems.length}
                  </span>
                )}
              </Link>

            </div>
          </div>

          {menuOpen && (
            <nav className="lg:hidden py-5 flex flex-col gap-5 border-t">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className="text-xs tracking-[2px]"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          )}

        </div>
      </header>
    </>
  );
}