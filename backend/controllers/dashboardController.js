// controllers/dashboardController.js
// Provides summary data used on the main Dashboard page.

const Expense = require("../models/Expense");
const Income = require("../models/Income");

// @desc   Get dashboard summary (totals + chart data)
// @route  GET /api/dashboard/summary
const getSummary = async (req, res) => {
  try {
    const userId = req.userId;

    // Fetch all expenses and incomes for this user
    const expenses = await Expense.find({ user: userId });
    const incomes = await Income.find({ user: userId });

    // Calculate totals
    const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
    const totalIncome = incomes.reduce((sum, item) => sum + item.amount, 0);
    const balance = totalIncome - totalExpense;
    const totalTransactions = expenses.length + incomes.length;

    // --- Data for Pie Chart: Expense by Category ---
    const categoryTotals = {};
    expenses.forEach((exp) => {
      categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount;
    });
    const pieChartData = Object.keys(categoryTotals).map((category) => ({
      category,
      total: categoryTotals[category],
    }));

    // --- Data for Bar Chart: Monthly Expenses (last 6 months) ---
    const monthlyExpenseMap = {};
    expenses.forEach((exp) => {
      const monthKey = new Date(exp.date).toLocaleString("default", {
        month: "short",
        year: "numeric",
      });
      monthlyExpenseMap[monthKey] = (monthlyExpenseMap[monthKey] || 0) + exp.amount;
    });
    const barChartData = Object.keys(monthlyExpenseMap).map((month) => ({
      month,
      total: monthlyExpenseMap[month],
    }));

    // --- Data for Line Chart: Income vs Expense by month ---
    const monthlyIncomeMap = {};
    incomes.forEach((inc) => {
      const monthKey = new Date(inc.date).toLocaleString("default", {
        month: "short",
        year: "numeric",
      });
      monthlyIncomeMap[monthKey] = (monthlyIncomeMap[monthKey] || 0) + inc.amount;
    });

    // Combine all months found in either income or expense data
    const allMonths = Array.from(
      new Set([...Object.keys(monthlyIncomeMap), ...Object.keys(monthlyExpenseMap)])
    );
    const lineChartData = allMonths.map((month) => ({
      month,
      income: monthlyIncomeMap[month] || 0,
      expense: monthlyExpenseMap[month] || 0,
    }));

    res.status(200).json({
      totalIncome,
      totalExpense,
      balance,
      totalTransactions,
      pieChartData,
      barChartData,
      lineChartData,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error: " + error.message });
  }
};

module.exports = { getSummary };
