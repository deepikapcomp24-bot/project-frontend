import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await API.post("/auth/login", { email, password });

      // ✅ Save token & role correctly
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role); // must be "admin" for admin

      // ✅ Redirect based on role
      if (res.data.user.role === "admin") {
        navigate("/admin"); // admin dashboard
      } else {
        navigate("/"); // user homepage
      }
    } catch (err) {
      console.error(err.response?.data || err);
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const leafUrl = "https://i.pinimg.com/474x/3b/41/fe/3b41fe59e721609f065c43904b2ad046.jpg"; // replace with real URL

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#f6efe7] overflow-hidden px-4">

      {/* 🌿 BIG & CLEAR LEAVES */}
      <img src={leafUrl} className="absolute top-8 left-8 w-36 opacity-40 rotate-12" alt="leaf" />
      <img src={leafUrl} className="absolute top-20 right-14 w-44 opacity-35 -rotate-12" alt="leaf" />

      <img src={leafUrl} className="absolute bottom-24 left-12 w-44 opacity-35 rotate-6" alt="leaf" />
      <img src={leafUrl} className="absolute bottom-10 right-13 w-36 opacity-40 -rotate-6" alt="leaf" />

      <img src={leafUrl} className="absolute top-1/3 left-45 w-40 opacity-30 rotate-90" alt="leaf" />
      <img src={leafUrl} className="absolute top-1/2 right-78 w-40 opacity-30 -rotate-90" alt="leaf" />

      <img src={leafUrl} className="absolute top-[12%] left-[38%] w-28 opacity-25 rotate-45" alt="leaf" />
      <img src={leafUrl} className="absolute bottom-[12%] right-[40%] w-28 opacity-25 -rotate-45" alt="leaf" />

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md rounded-3xl bg-[#fdfaf7] px-10 py-12 shadow-[0_20px_40px_rgba(0,0,0,0.12)]">
        <h2 className="text-center text-3xl font-serif text-[#3a2f2a]">
          Welcome Back
        </h2>
        <p className="mt-2 text-center text-sm text-[#7a6a5f]">
          Sign in to your personal library
        </p>

        <div className="my-6 h-px bg-[#d6c6b6]" />

        {error && (
          <p className="mb-4 text-center text-sm text-red-600 font-medium">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-xl border border-[#d8c7b5] bg-[#fefcf9] px-4 py-3 text-sm"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded-xl border border-[#d8c7b5] bg-[#fefcf9] px-4 py-3 text-sm"
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-2 rounded-full bg-[#3a2f2a] px-6 py-3 text-sm text-[#f6efe7] hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Signing in…" : "Login"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-[#7a6a5f]">
          Don&apos;t have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="cursor-pointer font-medium text-[#3a2f2a] hover:underline"
          >
            Create one
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
