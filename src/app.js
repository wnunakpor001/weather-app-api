const express = require("express");
const path = require("path");
const cors = require("cors");
const weatherRoutes = require("./routes/weather");

const app = express();

app.use(cors());
app.use(express.json());

// API routes first — must come before static middleware
app.use("/weather", weatherRoutes);

// Serve frontend static files
app.use(express.static(path.join(__dirname, "../public")));

// Root serves the frontend
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

module.exports = app;