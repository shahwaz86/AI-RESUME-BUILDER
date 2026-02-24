import { useState } from "react";

const ResumeBuilder = () => {
  const [resume, setResume] = useState({
    name: "",
    role: "",
    summary: "",
    skills: "",
    experience: "",
    projects: "",
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 pt-24 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 pb-20">

        {/* LEFT – FORM */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 text-white">
          <h2 className="text-2xl font-bold mb-6">Edit Resume</h2>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-3 rounded bg-white/20 border border-white/30"
              onChange={(e) =>
                setResume({ ...resume, name: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Job Role"
              className="w-full p-3 rounded bg-white/20 border border-white/30"
              onChange={(e) =>
                setResume({ ...resume, role: e.target.value })
              }
            />

            <textarea
              placeholder="Professional Summary"
              rows="4"
              className="w-full p-3 rounded bg-white/20 border border-white/30"
              onChange={(e) =>
                setResume({ ...resume, summary: e.target.value })
              }
            />

            <button className="w-full bg-yellow-400 text-black py-2 rounded-lg font-semibold hover:scale-105 transition">
              ✨ Generate Summary with AI
            </button>

            <textarea
              placeholder="Skills (comma separated)"
              rows="3"
              className="w-full p-3 rounded bg-white/20 border border-white/30"
              onChange={(e) =>
                setResume({ ...resume, skills: e.target.value })
              }
            />

            <textarea
              placeholder="Experience"
              rows="4"
              className="w-full p-3 rounded bg-white/20 border border-white/30"
              onChange={(e) =>
                setResume({ ...resume, experience: e.target.value })
              }
            />

            <textarea
              placeholder="Projects"
              rows="4"
              className="w-full p-3 rounded bg-white/20 border border-white/30"
              onChange={(e) =>
                setResume({ ...resume, projects: e.target.value })
              }
            />
          </div>
        </div>

        {/* RIGHT – PREVIEW */}
        <div className="bg-white rounded-2xl p-8 shadow-xl">
          <h1 className="text-3xl font-bold">{resume.name || "Your Name"}</h1>
          <p className="text-indigo-600 font-medium mb-4">
            {resume.role || "Job Role"}
          </p>

          <section className="mb-4">
            <h3 className="font-semibold">Summary</h3>
            <p className="text-sm text-gray-700">
              {resume.summary || "Your professional summary appears here."}
            </p>
          </section>

          <section className="mb-4">
            <h3 className="font-semibold">Skills</h3>
            <p className="text-sm text-gray-700">
              {resume.skills || "Your skills appear here."}
            </p>
          </section>

          <section className="mb-4">
            <h3 className="font-semibold">Experience</h3>
            <p className="text-sm text-gray-700">
              {resume.experience || "Your experience appears here."}
            </p>
          </section>

          <section>
            <h3 className="font-semibold">Projects</h3>
            <p className="text-sm text-gray-700">
              {resume.projects || "Your projects appear here."}
            </p>
          </section>
        </div>

      </div>
    </div>
  );
};

export default ResumeBuilder;