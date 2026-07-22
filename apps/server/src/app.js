import express from "express";

const app = express();

// Root Route
app.get("/", (req, res) => {
  res.send("Welcome to Nexus AI API 🚀");
});

export default app;
