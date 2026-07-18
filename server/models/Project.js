const mongoose = require("mongoose");

// This defines what a "Project" looks like when stored in MongoDB.
const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  techStack: {
    type: [String], // e.g. ["React", "Node.js", "MongoDB"]
    default: []
  },
  githubLink: {
    type: String,
    default: ""
  },
  liveLink: {
    type: String,
    default: ""
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Project", projectSchema);
