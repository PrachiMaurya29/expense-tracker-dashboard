// pages/Income.jsx
// Page where users can view, add, edit and delete Income entries.

import { useState, useEffect } from "react";
import DashboardLayout from "../components/DashboardLayout";
import TransactionTable from "../components/TransactionTable";
import IncomeForm from "../components/IncomeForm";
import {
  getIncomes,
  addIncome,
  updateIncome,
  deleteIncome,
} from "../services/incomeService";
import "./ListPage.css";

const Income = () => {
  const [incomes, setIncomes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingIncome, setEditingIncome] = useState(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchIncomes();
  }, []);

  const fetchIncomes = async () => {
    try {
      const data = await getIncomes();
      setIncomes(data);
    } catch (err) {
      setError("Failed to load income data.");
    }
  };

  const handleAddClick = () => {
    setEditingIncome(null);
    setShowForm(true);
  };

  const handleEdit = (income) => {
    setEditingIncome(income);
    setShowForm(true);
  };

  const handleDelete = async (income) => {
    if (window.confirm(`Delete income "${income.title}"?`)) {
      try {
        await deleteIncome(income._id);
        fetchIncomes();
      } catch (err) {
        setError("Failed to delete income.");
      }
    }
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (editingIncome) {
        await updateIncome(editingIncome._id, formData);
      } else {
        await addIncome(formData);
      }
      setShowForm(false);
      fetchIncomes();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save income.");
    }
  };

  // Filter incomes by search text (title), then sort latest first
  const filteredIncomes = incomes
    .filter((item) => item.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map((item) => ({ ...item, type: "income" })); // tag as income for the table

  return (
    <DashboardLayout title="Income">
      {error && <p className="form-error">{error}</p>}

      <div className="list-toolbar">
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <button className="btn btn-primary" onClick={handleAddClick}>
          + Add Income
        </button>
      </div>

      <TransactionTable
        transactions={filteredIncomes}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {showForm && (
        <IncomeForm
          editingIncome={editingIncome}
          onSubmit={handleFormSubmit}
          onCancel={() => setShowForm(false)}
        />
      )}
    </DashboardLayout>
  );
};

export default Income;
