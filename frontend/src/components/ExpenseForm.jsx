// components/ExpenseForm.jsx
// A form used to both ADD a new expense and EDIT an existing one.
// If "editingExpense" is passed in, the form pre-fills with its data.

import { useState, useEffect } from "react";
import "./FormStyles.css";

const CATEGORIES = [
  "Food",
  "Shopping",
  "Bills",
  "Travel",
  "Entertainment",
  "Education",
  "Health",
  "Other",
];

const ExpenseForm = ({ onSubmit, onCancel, editingExpense }) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  // If we're editing, fill the form with the existing expense data
  useEffect(() => {
    if (editingExpense) {
      setTitle(editingExpense.title);
      setAmount(editingExpense.amount);
      setCategory(editingExpense.category);
      setDate(editingExpense.date.substring(0, 10)); // format YYYY-MM-DD
      setNotes(editingExpense.notes || "");
    }
  }, [editingExpense]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Frontend validation
    if (!title.trim() || !amount || !category || !date) {
      setError("Please fill in Title, Amount, Category and Date.");
      return;
    }
    if (Number(amount) <= 0) {
      setError("Amount must be greater than 0.");
      return;
    }

    onSubmit({ title, amount: Number(amount), category, date, notes });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>{editingExpense ? "Edit Expense" : "Add Expense"}</h3>
        {error && <p className="form-error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Grocery shopping"
          />

          <label>Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="e.g. 500"
            min="0.01"
            step="0.01"
          />

          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <label>Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

          <label>Notes (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any extra details..."
          />

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingExpense ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExpenseForm;
