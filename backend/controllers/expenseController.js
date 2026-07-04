// controllers/expenseController.js
// Handles all CRUD operations for Expenses.

const Expense = require("../models/Expense");

const VALID_CATEGORIES = [
  "Food",
  "Shopping",
  "Bills",
  "Travel",
  "Entertainment",
  "Education",
  "Health",
  "Other",
];

// @desc   Get all expenses for the logged-in user
// @route  GET /api/expenses
const getExpenses = async (req, res) => {
  try {
    // Only fetch expenses belonging to the logged-in user, latest first
    const expenses = await Expense.find({ user: req.userId }).sort({ date: -1 });
    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({ message: "Server error: " + error.message });
  }
};

// @desc   Add a new expense
// @route  POST /api/expenses
const addExpense = async (req, res) => {
  try {
    const { title, amount, category, date, notes } = req.body;

    // Backend validation
    if (!title || !amount || !category || !date) {
      return res.status(400).json({ message: "Title, amount, category and date are required" });
    }
    if (amount <= 0) {
      return res.status(400).json({ message: "Amount must be greater than 0" });
    }
    if (!VALID_CATEGORIES.includes(category)) {
      return res.status(400).json({ message: "Invalid category" });
    }

    const expense = await Expense.create({
      user: req.userId,
      title,
      amount,
      category,
      date,
      notes: notes || "",
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: "Server error: " + error.message });
  }
};

// @desc   Update an existing expense
// @route  PUT /api/expenses/:id
const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    // Make sure the expense belongs to the logged-in user
    if (expense.user.toString() !== req.userId) {
      return res.status(403).json({ message: "Not authorized to edit this expense" });
    }

    const { title, amount, category, date, notes } = req.body;

    if (amount !== undefined && amount <= 0) {
      return res.status(400).json({ message: "Amount must be greater than 0" });
    }
    if (category && !VALID_CATEGORIES.includes(category)) {
      return res.status(400).json({ message: "Invalid category" });
    }

    expense.title = title ?? expense.title;
    expense.amount = amount ?? expense.amount;
    expense.category = category ?? expense.category;
    expense.date = date ?? expense.date;
    expense.notes = notes ?? expense.notes;

    const updatedExpense = await expense.save();
    res.status(200).json(updatedExpense);
  } catch (error) {
    res.status(500).json({ message: "Server error: " + error.message });
  }
};

// @desc   Delete an expense
// @route  DELETE /api/expenses/:id
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    if (expense.user.toString() !== req.userId) {
      return res.status(403).json({ message: "Not authorized to delete this expense" });
    }

    await expense.deleteOne();
    res.status(200).json({ message: "Expense deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error: " + error.message });
  }
};

module.exports = { getExpenses, addExpense, updateExpense, deleteExpense };
