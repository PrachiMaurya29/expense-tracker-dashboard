// controllers/incomeController.js
// Handles all CRUD operations for Income entries.

const Income = require("../models/Income");

// @desc   Get all income entries for the logged-in user
// @route  GET /api/income
const getIncomes = async (req, res) => {
  try {
    const incomes = await Income.find({ user: req.userId }).sort({ date: -1 });
    res.status(200).json(incomes);
  } catch (error) {
    res.status(500).json({ message: "Server error: " + error.message });
  }
};

// @desc   Add a new income entry
// @route  POST /api/income
const addIncome = async (req, res) => {
  try {
    const { title, amount, date, notes } = req.body;

    // Backend validation
    if (!title || !amount || !date) {
      return res.status(400).json({ message: "Title, amount and date are required" });
    }
    if (amount <= 0) {
      return res.status(400).json({ message: "Amount must be greater than 0" });
    }

    const income = await Income.create({
      user: req.userId,
      title,
      amount,
      date,
      notes: notes || "",
    });

    res.status(201).json(income);
  } catch (error) {
    res.status(500).json({ message: "Server error: " + error.message });
  }
};

// @desc   Update an existing income entry
// @route  PUT /api/income/:id
const updateIncome = async (req, res) => {
  try {
    const income = await Income.findById(req.params.id);

    if (!income) {
      return res.status(404).json({ message: "Income not found" });
    }

    if (income.user.toString() !== req.userId) {
      return res.status(403).json({ message: "Not authorized to edit this income" });
    }

    const { title, amount, date, notes } = req.body;

    if (amount !== undefined && amount <= 0) {
      return res.status(400).json({ message: "Amount must be greater than 0" });
    }

    income.title = title ?? income.title;
    income.amount = amount ?? income.amount;
    income.date = date ?? income.date;
    income.notes = notes ?? income.notes;

    const updatedIncome = await income.save();
    res.status(200).json(updatedIncome);
  } catch (error) {
    res.status(500).json({ message: "Server error: " + error.message });
  }
};

// @desc   Delete an income entry
// @route  DELETE /api/income/:id
const deleteIncome = async (req, res) => {
  try {
    const income = await Income.findById(req.params.id);

    if (!income) {
      return res.status(404).json({ message: "Income not found" });
    }

    if (income.user.toString() !== req.userId) {
      return res.status(403).json({ message: "Not authorized to delete this income" });
    }

    await income.deleteOne();
    res.status(200).json({ message: "Income deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error: " + error.message });
  }
};

module.exports = { getIncomes, addIncome, updateIncome, deleteIncome };
