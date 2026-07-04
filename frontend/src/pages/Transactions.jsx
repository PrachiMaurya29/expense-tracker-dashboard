// pages/Transactions.jsx
// Shows a combined history of ALL income + expense transactions,
// with search, type filter, and category filter.

import { useState, useEffect } from "react";
import DashboardLayout from "../components/DashboardLayout";
import TransactionTable from "../components/TransactionTable";
import { getExpenses } from "../services/expenseService";
import { getIncomes } from "../services/incomeService";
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

const Transactions = () => {
  const [allTransactions, setAllTransactions] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAllTransactions();
  }, []);

  const fetchAllTransactions = async () => {
    try {
      const [expenses, incomes] = await Promise.all([getExpenses(), getIncomes()]);

      // Tag each item with its type so we can tell them apart in one list
      const taggedExpenses = expenses.map((item) => ({ ...item, type: "expense" }));
      const taggedIncomes = incomes.map((item) => ({
        ...item,
        type: "income",
        category: "-", // income has no category
      }));

      setAllTransactions([...taggedExpenses, ...taggedIncomes]);
    } catch (err) {
      setError("Failed to load transactions.");
    }
  };

  // This page is view-only (editing happens on the Income/Expenses pages)
  const handleEdit = (item) => {
    alert(
      `To edit this ${item.type}, please go to the ${
        item.type === "income" ? "Income" : "Expenses"
      } page.`
    );
  };

  const handleDelete = (item) => {
    alert(
      `To delete this ${item.type}, please go to the ${
        item.type === "income" ? "Income" : "Expenses"
      } page.`
    );
  };

  const filteredTransactions = allTransactions
    .filter((item) => item.title.toLowerCase().includes(search.toLowerCase()))
    .filter((item) => typeFilter === "All" || item.type === typeFilter)
    .filter((item) => categoryFilter === "All" || item.category === categoryFilter)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <DashboardLayout title="Transactions">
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
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="All">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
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
      </div>

      <TransactionTable
        transactions={filteredTransactions}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </DashboardLayout>
  );
};

export default Transactions;
