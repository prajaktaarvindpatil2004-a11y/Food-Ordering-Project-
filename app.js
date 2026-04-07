// Import express
const express = require("express");

// Import middleware packages
const cors = require("cors");
const bodyParser = require("body-parser");
const authRoutes = require("./routes/auth");

// Create express application
const app = express();

// Use middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Import error middleware
const errorMiddleware = require("./middleware/errors");

// Routes
app.use("/api/user", authRoutes);

// Global error middleware - must be last
app.use(errorMiddleware);

module.exports = app;
