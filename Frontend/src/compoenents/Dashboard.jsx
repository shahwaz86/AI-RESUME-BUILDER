import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 pt-24 px-6">

      {/* Header */}
      <div className="max-w-7xl mx-auto text-white mb-10">
        <h1 className="text-4xl font-extrabold mb-2">
          Dashboard 👋
        </h1>
        <p className="text-white/80">
          Manage your AI-generated resumes
        </p>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6 mb-12">
        {[
          { title: "Total Resumes", value: "3" },
          { title: "AI Generations", value: "12" },
          { title: "Public Links", value: "2" },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-6 text-white shadow-lg"
          >
            <h3 className="text-sm text-white/70">{item.title}</h3>
            <p className="text-3xl font-bold mt-2">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Create Resume */}
      <div className="max-w-7xl mx-auto mb-10">
        <Link
          to="/resume/create"
          className="inline-block bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:scale-105 transition"
        >
          + Create New Resume
        </Link>
      </div>

      {/* Resume Cards */}
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">

        {/* Resume Card */}
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 text-white shadow-xl hover:scale-[1.02] transition"
          >
            <h3 className="text-xl font-bold mb-2">
              Frontend Developer Resume
            </h3>
            <p className="text-white/70 text-sm mb-4">
              Last updated: 2 days ago
            </p>

            <div className="flex gap-3">
              <Link
                to="/resume/edit/1"
                className="flex-1 bg-indigo-500 text-center py-2 rounded-lg hover:bg-indigo-600 transition"
              >
                Edit
              </Link>
              <Link
                to="/resume/view/1"
                className="flex-1 border border-white/30 text-center py-2 rounded-lg hover:bg-white/10 transition"
              >
                View
              </Link>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Dashboard;