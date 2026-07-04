// components/IncomeExpenseLineChart.jsx
// Line chart comparing Income vs Expense across months.

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

const IncomeExpenseLineChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <p className="chart-empty">No transaction data yet.</p>;
  }

  const chartData = {
    labels: data.map((item) => item.month),
    datasets: [
      {
        label: "Income",
        data: data.map((item) => item.income),
        borderColor: "#4ade80",
        backgroundColor: "#4ade80",
        tension: 0.3,
      },
      {
        label: "Expense",
        data: data.map((item) => item.expense),
        borderColor: "#f87171",
        backgroundColor: "#f87171",
        tension: 0.3,
      },
    ],
  };

  return <Line data={chartData} />;
};

export default IncomeExpenseLineChart;
