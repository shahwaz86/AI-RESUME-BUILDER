import { Link } from "react-router-dom";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../redux/slice/userSlice";
import { toast } from "react-toastify";

const Signup = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {loading} = useSelector((state) => state.user);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });


   const handleChange = (e) =>{
      setFormData({...formData, [e.target.name]: e.target.value});
    }
  
    const handleSubmit = async(e) =>{
      e.preventDefault();
      const {name,email,password} = formData;
      try{
        await dispatch(registerUser({email, password,name})).unwrap();
        navigate("/");
        toast.success("login successfully");
  
  
      }
      catch(err){
        console.log(err);
        toast.error(err);
      }
      setFormData({
        name: "",
        email: "",
        password: ""
      });
    }


  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center px-4">

      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl w-full max-w-md p-8 text-white">
        
        <h2 className="text-3xl font-bold text-center mb-2">
          Create Account ✨
        </h2>
        <p className="text-center text-white/80 mb-8">
          Start building your AI-powered resume
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block mb-1 text-sm">Full Name</label>
            <input
              type="text"
              placeholder="John Doe"
              name="name"
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm">Email</label>
            <input
              type="email"
              name="email"
              onChange={handleChange}
              required
              placeholder="you@example.com"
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
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-sm text-white/80 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-yellow-300 hover:underline">
            Login
          </Link>
        </p>
      </div>

    </div>
  );
};

export default Signup;