// models/Expense.js
// Defines the structure of an Expense document in MongoDB.

const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    // Every expense belongs to a specific user
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [0.01, "Amount must be greater than 0"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "Food",
        "Shopping",
        "Bills",
        "Travel",
        "Entertainment",
        "Education",
        "Health",
        "Other",
      ],
    },
    date: {
      type: Date,
      required: [true, "Date is required"],
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Expense", expenseSchema);
