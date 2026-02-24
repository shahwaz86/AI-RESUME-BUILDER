import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector , useDispatch } from "react-redux";
import { logoutUser } from "../redux/slice/userSlice";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

    const user = useSelector((state) => state.user.userData);
  const handleLogout = async() => {
    // localStorage.removeItem("user");
    await dispatch(logoutUser()).unwrap();
    navigate("/login");
  };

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
            {!user ? (
              <>
                <Link to="/" className="hover:text-yellow-300 transition">
                  Home
                </Link>
                <Link to="/login" className="hover:text-yellow-300 transition">
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-yellow-400 text-black px-5 py-2 rounded-lg font-semibold hover:scale-105 transition"
                >
                  Get Started
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/dashboard"
                  className="hover:text-yellow-300 transition"
                >
                  Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  className="bg-red-500 px-5 py-2 rounded-lg font-semibold hover:scale-105 transition cursor-pointer"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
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
            {!user ? (
              <>
                <Link to="/" onClick={() => setOpen(false)}>
                  Home
                </Link>
                <Link to="/login" onClick={() => setOpen(false)}>
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="block bg-yellow-400 text-black text-center py-2 rounded-lg font-semibold"
                  onClick={() => setOpen(false)}
                >
                  Get Started
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setOpen(false)}
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full bg-red-500 py-2 rounded-lg font-semibold cursor-pointer"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;