const express = require("express");
const cors = require("cors");
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// ✅ Root route for testing backend
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// Routes
const userRoutes = require("./routes/userRoutes");
const groupRoutes = require("./routes/groupRoutes");

// Mount routes under /api
app.use("/api/users", userRoutes);
app.use("/api/groups", groupRoutes);

module.exports = app;
