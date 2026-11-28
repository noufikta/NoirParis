import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuthStore } from "../store/authStore";

export default function Login() {

  const navigate = useNavigate();

  const login = useAuthStore((state) => state.login);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();

    setError("");
    setLoading(true);

    try {

      await login(email, password);

      navigate("/account");

    } catch {

      setError("Invalid email or password.");

    } finally {

      setLoading(false);

    }
  };

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-6 py-20">

      <div className="w-full max-w-md">

        <div className="text-center mb-10">

          <h1 className="text-4xl font-serif tracking-widest">
            NOIR PARIS
          </h1>

          <p className="text-xs tracking-[3px] mt-4 text-gray-500">
            WELCOME BACK
          </p>

        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="text-xs tracking-widest">
              EMAIL ADDRESS
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-b py-4 outline-none"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="text-xs tracking-widest">
              PASSWORD
            </label>

            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-b py-4 outline-none"
              placeholder="Enter your password"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            disabled={loading}
            className="w-full bg-black text-white py-5 text-xs tracking-[3px] disabled:opacity-50"
          >
            {loading ? "SIGNING IN..." : "SIGN IN"}
          </button>

        </form>

        <p className="text-sm text-center mt-8 text-gray-500">
          Don't have an account?{" "}
          <Link to="/register" className="text-black underline">
            Create account
          </Link>
        </p>

      </div>

    </main>
  );
}