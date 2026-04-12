require("dotenv").config();

const path = require("path");
const cors = require("cors");
const express = require("express");
const replyRoutes = require("./routes/replyRoutes");
const { notFoundHandler, errorHandler } = require("./middleware/errorHandlers");

function createApp() {
  // Express is the backend framework we use to create API routes.
  const app = express();

  // CORS lets a frontend app call this backend.
  app.use(cors());

  // This lets the backend read JSON sent from the frontend.
  // Example JSON: { "email": "...", "tone": "formal" }
  app.use(express.json({ limit: "1mb" }));

  // This serves the simple demo page from the public folder.
  app.use(express.static(path.join(__dirname, "..", "public")));

  // A small test route to check if the backend is running.
  app.get("/health", (req, res) => {
    res.json({
      status: "ok",
      service: "AI Email Reply Assistant",
      demoMode: process.env.DEMO_MODE !== "false"
    });
  });

  // These connect our reply routes.
  // "/" means the route can be /generate-reply.
  // "/api" means the route can also be /api/generate-reply.
  app.use("/", replyRoutes);
  app.use("/api", replyRoutes);

  // If no route matches, send a 404 error.
  app.use(notFoundHandler);

  // If something breaks, send a clean error response.
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
