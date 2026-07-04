// pages/Dashboard.jsx
// The main dashboard page shown after login.
// Shows summary cards and 3 charts.

import { useState, useEffect } from "react";
import DashboardLayout from "../components/DashboardLayout";
import DashboardCard from "../components/DashboardCard";
import ExpensePieChart from "../components/ExpensePieChart";
import MonthlyBarChart from "../components/MonthlyBarChart";
import IncomeExpenseLineChart from "../components/IncomeExpenseLineChart";
import { getDashboardSummary } from "../services/dashboardService";
import "./Dashboard.css";

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      setLoading(true);
      const data = await getDashboardSummary();
      setSummary(data);
    } catch (err) {
      setError("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout title="Dashboard">
      {loading && <p>Loading dashboard...</p>}
      {error && <p className="form-error">{error}</p>}

      {summary && (
        <>
          {/* Summary Cards */}
          <div className="cards-row">
            <DashboardCard
              title="Total Income"
              value={`₹${summary.totalIncome.toFixed(2)}`}
              color="#4ade80"
              icon="⬆️"
            />
            <DashboardCard
              title="Total Expense"
              value={`₹${summary.totalExpense.toFixed(2)}`}
              color="#f87171"
              icon="⬇️"
            />
            <DashboardCard
              title="Current Balance"
              value={`₹${summary.balance.toFixed(2)}`}
              color="#38bdf8"
              icon="💰"
            />
            <DashboardCard
              title="Transactions"
              value={summary.totalTransactions}
              color="#a78bfa"
              icon="📄"
            />
          </div>

          {/* Charts */}
          <div className="charts-grid">
            <div className="chart-box">
              <h4>Expense by Category</h4>
              <ExpensePieChart data={summary.pieChartData} />
            </div>
            <div className="chart-box">
              <h4>Monthly Expenses</h4>
              <MonthlyBarChart data={summary.barChartData} />
            </div>
            <div className="chart-box chart-box-wide">
              <h4>Income vs Expense</h4>
              <IncomeExpenseLineChart data={summary.lineChartData} />
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
};

export default Dashboard;
