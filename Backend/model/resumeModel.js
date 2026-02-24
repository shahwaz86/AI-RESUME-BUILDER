const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    title: {
      type: String,
      default: "My Resume",
    },

    personalInfo: {
      fullName: String,
      email: String,
      phone: String,
      location: String,
      linkedin: String,
      github: String,
      portfolio: String,
      summary: String, // AI-generated or manual
    },

    education: [
      {
        degree: String,
        institution: String,
        startYear: String,
        endYear: String,
      },
    ],

    skills: [String],

    experience: [
      {
        role: String,
        company: String,
        startDate: String,
        endDate: String,
        description: String, // AI enhanced
      },
    ],

    projects: [
      {
        title: String,
        description: String, // AI enhanced
        techStack: [String],
        link: String,
      },
    ],

    profileImage: {
      type: String, // ImageKit URL
    },

    isPublic: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Resume = mongoose.model("Resume", resumeSchema);

module.exports = Resume;