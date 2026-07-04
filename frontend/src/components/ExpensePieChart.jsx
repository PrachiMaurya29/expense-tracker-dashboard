// components/ExpensePieChart.jsx
// Pie chart showing expense breakdown by category.

import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS = [
  "#38bdf8",
  "#facc15",
  "#f87171",
  "#4ade80",
  "#a78bfa",
  "#fb923c",
  "#2dd4bf",
  "#94a3b8",
];

const ExpensePieChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <p className="chart-empty">No expense data yet.</p>;
  }

  const chartData = {
    labels: data.map((item) => item.category),
    datasets: [
      {
        data: data.map((item) => item.total),
        backgroundColor: COLORS,
        borderWidth: 1,
      },
    ],
  };

  return <Pie data={chartData} />;
};

export default ExpensePieChart;
