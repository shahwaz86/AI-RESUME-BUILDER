import { Link } from "react-router-dom";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../redux/slice/userSlice";
import { toast } from "react-toastify";


const Login = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading} = useSelector((state) => state.user);

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) =>{
    setFormData({...formData, [e.target.name]: e.target.value});
  }

  const handleSubmit = async(e) =>{
    e.preventDefault();
    const {email, password} = formData;
    try{
      await dispatch(loginUser({email, password})).unwrap();
      navigate("/");
      toast.success("login successfully");


    }
    catch(err){
      console.log(err);
      toast.error(err);
    }
    setFormData({
      email: "",
      password: ""
    });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center px-4">

      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl w-full max-w-md p-8 text-white">
        
        <h2 className="text-3xl font-bold text-center mb-2">
          Welcome Back 👋
        </h2>
        <p className="text-center text-white/80 mb-8">
          Login to continue building your resume
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block mb-1 text-sm">Email</label>
            <input
              type="email"
              name="email"
              onChange={handleChange}
              placeholder="you@example.com"
              required
              className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm">Password</label>
            <input
              type="password"
              name="password"
              onChange={handleChange}
              required
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          <button disabled={loading} className="w-full bg-yellow-400 text-black py-3 rounded-lg font-semibold hover:scale-105 transition cursor-pointer">
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center text-sm text-white/80 mt-6">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-yellow-300 hover:underline">
            Sign up
          </Link>
        </p>
      </div>

    </div>
  );
};

export default Login;