import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import compression from "compression";
import apiRoutes from "./api/v1/routes/index.js";

const app = express();

/* -------------------------
   Global Middleware
-------------------------- */

// Parse incoming JSON
app.use(express.json());

// Allow frontend requests
app.use(cors());

// Add security headers
app.use(helmet());

// Log every request
app.use(morgan("dev"));

// Compress responses
app.use(compression());

/* -------------------------
   Routes
-------------------------- */

app.get("/", (req, res) => {
  res.send("Welcome to Nexus AI API 🚀");
});

app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy",
  });
});

app.use("/api/v1", apiRoutes);

export default app;
