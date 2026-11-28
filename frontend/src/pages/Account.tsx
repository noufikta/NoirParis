import { Link, useNavigate } from "react-router-dom";

import { useAuthStore } from "../store/authStore";

export default function Account() {

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="text-center py-32">
        Please sign in to view your account.
        <div>
          <Link to="/login" className="underline mt-4 inline-block">
            Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="max-w-[1000px] mx-auto px-6 py-20">

      <h1 className="text-4xl font-serif">
        My Account
      </h1>

      <div className="border p-8 mt-10">

        <p className="text-xs tracking-widest text-gray-500">
          CUSTOMER INFORMATION
        </p>

        <h2 className="text-2xl mt-5">
          {user.username}
        </h2>

        <p className="mt-3 text-gray-500">
          {user.email}
        </p>

        <p className="mt-2 text-gray-500">
          {user.phone || "Phone number not added"}
        </p>

      </div>

      <div className="flex flex-col gap-5 mt-10">

        <Link to="/orders" className="border-b pb-4">
          My Orders →
        </Link>

        <Link to="/wishlist" className="border-b pb-4">
          My Wishlist →
        </Link>

        <button
          onClick={handleLogout}
          className="text-left text-red-600"
        >
          Sign Out
        </button>

      </div>

    </main>
  );
}