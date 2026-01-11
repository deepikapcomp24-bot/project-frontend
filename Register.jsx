import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    place: "",
    age: "",
    email: "",
    phone: "",
    education: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await API.post("/auth/register", formData);
      alert("Account created successfully");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const leafUrl = "https://i.pinimg.com/474x/3b/41/fe/3b41fe59e721609f065c43904b2ad046.jpg"; // 🔁 replace with your image URL

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#f6efe7] overflow-hidden px-4">

      {/* 🌿 Background Leaf Images */}
      <img src={leafUrl} className="absolute top-8 left-8 w-36 opacity-40 rotate-12" alt="leaf" />
      <img src={leafUrl} className="absolute top-20 right-12 w-44 opacity-35 -rotate-12" alt="leaf" />

      <img src={leafUrl} className="absolute bottom-24 left-20 w-44 opacity-35 rotate-6" alt="leaf" />
      <img src={leafUrl} className="absolute bottom-10 right-10 w-36 opacity-40 -rotate-6" alt="leaf" />

      <img src={leafUrl} className="absolute top-1/4 left-50 w-40 opacity-30 rotate-90" alt="leaf" />
      <img src={leafUrl} className="absolute top-1/2.5 right-50 w-43 opacity-30 -rotate-90" alt="leaf" />

      <img src={leafUrl} className="absolute top-[15%] left-[40%] w-28 opacity-25 rotate-45" alt="leaf" />
      <img src={leafUrl} className="absolute bottom-[15%] right-[40%] w-28 opacity-25 -rotate-45" alt="leaf" />

      {/* Register Card */}
      <div className="relative z-10 w-full max-w-lg rounded-3xl bg-[#fdfaf7] px-10 py-12 shadow-[0_20px_40px_rgba(0,0,0,0.12)]">

        <h2 className="text-center text-3xl font-serif text-[#3a2f2a]">
          Create Your Account
        </h2>
        <p className="mt-2 text-center text-sm text-[#7a6a5f]">
          Join the modern reading library
        </p>

        <div className="my-6 h-px bg-[#d6c6b6]" />

        {error && (
          <p className="mb-4 text-center text-sm text-red-600 font-medium">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <input name="name" placeholder="Full name" onChange={handleChange} required className="col-span-2 input" />
          <input name="place" placeholder="Place" onChange={handleChange} required className="input" />
          <input name="age" type="number" placeholder="Age" onChange={handleChange} required className="input" />
          <input name="email" type="email" placeholder="Email address" onChange={handleChange} required className="col-span-2 input" />
          <input name="phone" placeholder="Phone number" onChange={handleChange} required className="input" />
          <input name="education" placeholder="Education" onChange={handleChange} required className="input" />
          <input name="password" type="password" placeholder="Password" onChange={handleChange} required className="col-span-2 input" />

          <button
            type="submit"
            disabled={loading}
            className="col-span-2 mt-2 rounded-full bg-[#3a2f2a] px-6 py-3 text-sm font-medium text-[#f6efe7] hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Creating account…" : "Register"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-[#7a6a5f]">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="cursor-pointer font-medium text-[#3a2f2a] hover:underline"
          >
            Login
          </span>
        </p>
      </div>

      {/* Input Styles */}
      <style>
        {`
          .input {
            width: 100%;
            border-radius: 0.75rem;
            border: 1px solid #d8c7b5;
            background-color: #fefcf9;
            padding: 0.75rem 1rem;
            font-size: 0.875rem;
            color: #3a2f2a;
            outline: none;
          }
          .input:focus {
            box-shadow: 0 0 0 1px #3a2f2a;
          }
        `}
      </style>
    </div>
  );
}

export default Register;
