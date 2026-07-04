// routes/dashboardRoutes.js
// Defines the URL endpoint for the dashboard summary.

const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const { getSummary } = require("../controllers/dashboardController");

router.get("/summary", protect, getSummary);

module.exports = router;
