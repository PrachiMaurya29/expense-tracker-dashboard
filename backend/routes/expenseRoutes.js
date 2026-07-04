// routes/expenseRoutes.js
// Defines the URL endpoints for expense CRUD operations.
// All routes here are protected (user must be logged in).

const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense,
} = require("../controllers/expenseController");

router.get("/", protect, getExpenses);
router.post("/", protect, addExpense);
router.put("/:id", protect, updateExpense);
router.delete("/:id", protect, deleteExpense);

module.exports = router;
