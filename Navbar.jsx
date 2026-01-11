import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative bg-[#f6efe7] overflow-hidden"
    >
      {/* 🌿 Leaf images (IMAGE URL only) */}
      <img
        src="https://i.pinimg.com/474x/3b/41/fe/3b41fe59e721609f065c43904b2ad046.jpg"
        alt="leaf"
        className="pointer-events-none absolute left-2 top- w-32 opacity-[0.20]"
      />

      <img
        src="https://i.pinimg.com/474x/3b/41/fe/3b41fe59e721609f065c43904b2ad046.jpg"
        alt="leaf"
        className="pointer-events-none absolute right-1 top-0.5 w-30 opacity-[0.20] rotate-6"
      />

      

      {/* Navbar content */}
      <div className="relative flex items-center justify-between px-20 py-10">
        {/* Left text */}
        <div className="text-xs tracking-widest text-[#7a6a5f]">
          MODERN • READING
        </div>

        {/* Center title */}
        <h1 className="text-[50px] tracking-[0.44em] font-light text-[#3a2f2a]">
          LIBRARY
        </h1>

        {/* Right actions */}
        <div className="flex gap-6 text-xs tracking-widest text-[#47372f]">
          {token && (
            <span
              onClick={() => navigate("/profile")}
              className="cursor-pointer hover:text-[#3a2f2a] transition"
            >
              ACCOUNT
            </span>
          )}
          {token ? (
            <span
              onClick={handleLogout}
              className="cursor-pointer hover:text-[#3a2f2a] transition"
            >
              LOGOUT
            </span>
          ) : (
            <Link to="/login" className="hover:text-[#3a2f2a] transition">
              LOGIN
            </Link>
          )}
        </div>
      </div>

      {/* 📜 Divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#cbb8a5] to-transparent opacity-80" />
    </motion.header>
  );
}

export default Navbar;
