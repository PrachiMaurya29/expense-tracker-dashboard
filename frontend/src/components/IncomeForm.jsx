// components/IncomeForm.jsx
// A form used to both ADD a new income entry and EDIT an existing one.

import { useState, useEffect } from "react";
import "./FormStyles.css";

const IncomeForm = ({ onSubmit, onCancel, editingIncome }) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingIncome) {
      setTitle(editingIncome.title);
      setAmount(editingIncome.amount);
      setDate(editingIncome.date.substring(0, 10));
      setNotes(editingIncome.notes || "");
    }
  }, [editingIncome]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Frontend validation
    if (!title.trim() || !amount || !date) {
      setError("Please fill in Title, Amount and Date.");
      return;
    }
    if (Number(amount) <= 0) {
      setError("Amount must be greater than 0.");
      return;
    }

    onSubmit({ title, amount: Number(amount), date, notes });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>{editingIncome ? "Edit Income" : "Add Income"}</h3>
        {error && <p className="form-error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Monthly Salary"
          />

          <label>Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="e.g. 40000"
            min="0.01"
            step="0.01"
          />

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
              {editingIncome ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default IncomeForm;
