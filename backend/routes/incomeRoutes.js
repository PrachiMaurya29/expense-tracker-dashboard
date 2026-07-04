// routes/incomeRoutes.js
// Defines the URL endpoints for income CRUD operations.
// All routes here are protected (user must be logged in).

const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  getIncomes,
  addIncome,
  updateIncome,
  deleteIncome,
} = require("../controllers/incomeController");

router.get("/", protect, getIncomes);
router.post("/", protect, addIncome);
router.put("/:id", protect, updateIncome);
router.delete("/:id", protect, deleteIncome);

module.exports = router;
