import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Category from "./pages/Category";
import ProductDetails from "./pages/ProductDetails";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Account from "./pages/Account";

function App() {

  return (

    <Routes>

      <Route element={<Layout />}>

        {/* Public pages */}

        <Route path="/" element={<Home />} />

        <Route path="/shop" element={<Shop />} />

        <Route
          path="/category/:slug"
          element={<Category />}
        />

        <Route
          path="/product/:slug"
          element={<ProductDetails />}
        />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/wishlist" element={<Wishlist />} />

        {/* Customer protected pages */}

        <Route element={<ProtectedRoute />}>

          <Route path="/account" element={<Account />} />

          <Route
            path="/orders"
            element={
              <div className="py-32 text-center">
                Order history will be available in Stage 4.
              </div>
            }
          />

          <Route
            path="/checkout"
            element={
              <div className="py-32 text-center">
                Secure checkout will be implemented in Stage 4.
              </div>
            }
          />

        </Route>

        <Route
          path="*"
          element={
            <div className="py-32 text-center">
              <h1 className="text-4xl font-serif">404</h1>
              <p className="mt-4">Page not found.</p>
            </div>
          }
        />

      </Route>

    </Routes>

  );
}

export default App;