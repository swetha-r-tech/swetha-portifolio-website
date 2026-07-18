require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const projectRoutes = require("./routes/projects");

const app = express();

// ---- Middleware ----
app.use(cors());
app.use(express.json()); // lets us read JSON from request bodies

// ---- Serve the frontend (the public folder) ----
app.use(express.static(path.join(__dirname, "..", "public")));

// ---- API routes ----
app.use("/api/projects", projectRoutes);

// ---- Connect to MongoDB Atlas ----
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err.message));

// ---- Start server ----
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
