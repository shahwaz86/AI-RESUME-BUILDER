import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className="bg-white/10 backdrop-blur-xl border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-extrabold bg-gradient-to-r from-yellow-300 via-pink-400 to-indigo-400 bg-clip-text text-transparent"
          >
            AI Resume
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-white font-medium">
            <Link
              to="/"
              className="hover:text-yellow-300 transition"
            >
              Home
            </Link>

            <Link
              to="/login"
              className="hover:text-yellow-300 transition"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="bg-yellow-400 text-black px-5 py-2 rounded-lg font-semibold hover:scale-105 transition"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Button */}
          <button
            className="md:hidden text-white text-3xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden px-6 pb-6 space-y-4 text-white bg-white/10 backdrop-blur-xl">
            <Link
              to="/"
              className="block hover:text-yellow-300"
              onClick={() => setOpen(false)}
            >
              Home
            </Link>

            <Link
              to="/login"
              className="block hover:text-yellow-300"
              onClick={() => setOpen(false)}
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="block bg-yellow-400 text-black text-center py-2 rounded-lg font-semibold"
              onClick={() => setOpen(false)}
            >
              Get Started
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;