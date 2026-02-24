import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white">
      
      {/* HERO SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div>
          <span className="inline-block mb-4 px-4 py-1 bg-white/20 rounded-full text-sm">
            🚀 AI Powered Resume Builder
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Build a <span className="text-yellow-300">Job-Winning Resume</span>  
            <br /> with AI
          </h1>

          <p className="text-lg text-white/90 mb-8">
            Create professional resumes in minutes.  
            Let AI write summaries, projects, and experience for you.
          </p>

          <div className="flex gap-4">
            <Link
              to="/signup"
              className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition"
            >
              Get Started Free
            </Link>

            <Link
              to="/login"
              className="border border-white px-6 py-3 rounded-lg hover:bg-white/10 transition"
            >
              Login
            </Link>
          </div>
        </div>

        {/* Right Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl">
          <h3 className="text-xl font-semibold mb-4">✨ What AI Does for You</h3>

          <ul className="space-y-4 text-white/90">
            <li>✔ Generates professional summaries</li>
            <li>✔ Improves project descriptions</li>
            <li>✔ Optimizes resume for ATS</li>
            <li>✔ Saves hours of manual writing</li>
          </ul>
        </div>

      </div>

      {/* FEATURES SECTION */}
      <div className="bg-white text-gray-800 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center">
          
          <div className="p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">🤖 AI Writing</h3>
            <p className="text-gray-600">
              Let AI generate and enhance resume content instantly.
            </p>
          </div>

          <div className="p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">📄 Multiple Resumes</h3>
            <p className="text-gray-600">
              Create and manage multiple resumes for different roles.
            </p>
          </div>

          <div className="p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">🔗 Share Anywhere</h3>
            <p className="text-gray-600">
              Share your resume using a public link.
            </p>
          </div>

        </div>
      </div>

      {/* FOOTER CTA */}
      <div className="py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to build your resume?
        </h2>
        <Link
          to="/signup"
          className="inline-block bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold hover:scale-105 transition"
        >
          Start for Free 🚀
        </Link>
      </div>

    </div>
  );
};

export default Home;