import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import compression from "compression";
import notFound from "./middleware/notFound.middleware.js";
import errorHandler from "./middleware/error.middleware.js";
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

// Root Route
app.get("/", (req, res) => {
  res.send("Welcome to Nexus AI API 🚀");
});

// API Routes
app.use("/api/v1", apiRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
