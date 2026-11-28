import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-24">

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          <div>
            <h2 className="text-3xl font-serif tracking-[7px]">
              NOIR
            </h2>

            <p className="text-xs tracking-[5px] mt-2">
              PARIS
            </p>

            <p className="text-gray-400 text-sm mt-6 max-w-xs leading-7">
              Contemporary essentials designed for
              those who believe less is more.
            </p>
          </div>

          <div>
            <h3 className="text-xs tracking-[3px] mb-6">
              CUSTOMER SERVICE
            </h3>

            <div className="flex flex-col gap-4 text-sm text-gray-400">
              <Link to="/shop">Shop</Link>
              <Link to="/account">My Account</Link>
              <Link to="/orders">Orders</Link>
              <Link to="/contact">Contact Us</Link>
            </div>
          </div>

          <div>
            <h3 className="text-xs tracking-[3px] mb-6">
              INFORMATION
            </h3>

            <div className="flex flex-col gap-4 text-sm text-gray-400">
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/shipping">Shipping Policy</Link>
              <Link to="/returns">Returns & Refunds</Link>
              <Link to="/terms">Terms & Conditions</Link>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between gap-4 text-xs text-gray-500">

          <p>© 2026 NOIR PARIS. All rights reserved.</p>

          <p>MADE FOR EVERYDAY ELEGANCE.</p>

        </div>

      </div>
    </footer>
  );
}