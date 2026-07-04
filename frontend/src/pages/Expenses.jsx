// pages/Expenses.jsx
// Page where users can view, add, edit and delete Expenses.

import { useState, useEffect } from "react";
import DashboardLayout from "../components/DashboardLayout";
import TransactionTable from "../components/TransactionTable";
import ExpenseForm from "../components/ExpenseForm";
import {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense,
} from "../services/expenseService";
import "./ListPage.css";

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

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const data = await getExpenses();
      setExpenses(data);
    } catch (err) {
      setError("Failed to load expense data.");
    }
  };

  const handleAddClick = () => {
    setEditingExpense(null);
    setShowForm(true);
  };

  const handleEdit = (expense) => {
    setEditingExpense(expense);
    setShowForm(true);
  };

  const handleDelete = async (expense) => {
    if (window.confirm(`Delete expense "${expense.title}"?`)) {
      try {
        await deleteExpense(expense._id);
        fetchExpenses();
      } catch (err) {
        setError("Failed to delete expense.");
      }
    }
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (editingExpense) {
        await updateExpense(editingExpense._id, formData);
      } else {
        await addExpense(formData);
      }
      setShowForm(false);
      fetchExpenses();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save expense.");
    }
  };

  // Filter by search text + category, then sort latest first
  const filteredExpenses = expenses
    .filter((item) => item.title.toLowerCase().includes(search.toLowerCase()))
    .filter((item) => categoryFilter === "All" || item.category === categoryFilter)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map((item) => ({ ...item, type: "expense" }));

  return (
    <DashboardLayout title="Expenses">
      {error && <p className="form-error">{error}</p>}

      <div className="list-toolbar">
        <div className="filters-row">
          <input
            type="text"
            placeholder="Search by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
          <select
            className="filter-select"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <button className="btn btn-primary" onClick={handleAddClick}>
          + Add Expense
        </button>
      </div>

      <TransactionTable
        transactions={filteredExpenses}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {showForm && (
        <ExpenseForm
          editingExpense={editingExpense}
          onSubmit={handleFormSubmit}
          onCancel={() => setShowForm(false)}
        />
      )}
    </DashboardLayout>
  );
};

export default Expenses;
