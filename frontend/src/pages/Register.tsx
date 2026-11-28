import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuthStore } from "../store/authStore";

export default function Register() {

  const navigate = useNavigate();

  const register = useAuthStore((state) => state.register);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();

    setLoading(true);
    setError("");

    try {

      await register(username, email, phone, password);

      navigate("/login", {
        state: {
          message: "Account created. Please sign in.",
        },
      });

    } catch (err: any) {

      const data = err.response?.data;

      setError(
        typeof data === "object"
          ? Object.entries(data)
              .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
              .join(" | ")
          : "Unable to create account."
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <main className="min-h-[75vh] flex items-center justify-center px-6 py-20">

      <div className="w-full max-w-md">

        <div className="text-center mb-10">

          <h1 className="text-4xl font-serif tracking-widest">
            NOIR PARIS
          </h1>

          <p className="text-xs tracking-[3px] mt-4 text-gray-500">
            CREATE YOUR ACCOUNT
          </p>

        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Full name / Username"
            className="w-full border-b py-4 outline-none text-sm"
          />

          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="w-full border-b py-4 outline-none text-sm"
          />

          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Mobile number"
            className="w-full border-b py-4 outline-none text-sm"
          />

          <input
            required
            type="password"
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (minimum 8 characters)"
            className="w-full border-b py-4 outline-none text-sm"
          />

          {error && (
            <p className="text-xs text-red-600">{error}</p>
          )}

          <button
            disabled={loading}
            className="w-full bg-black text-white py-5 text-xs tracking-[3px]"
          >
            {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
          </button>

        </form>

        <p className="text-sm text-center mt-8 text-gray-500">
          Already registered?{" "}
          <Link to="/login" className="underline text-black">
            Sign in
          </Link>
        </p>

      </div>

    </main>
  );
}