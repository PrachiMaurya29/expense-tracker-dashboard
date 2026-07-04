// components/MonthlyBarChart.jsx
// Bar chart showing total expenses for each month.

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const MonthlyBarChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <p className="chart-empty">No expense data yet.</p>;
  }

  const chartData = {
    labels: data.map((item) => item.month),
    datasets: [
      {
        label: "Monthly Expenses",
        data: data.map((item) => item.total),
        backgroundColor: "#f87171",
        borderRadius: 5,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false } },
  };

  return <Bar data={chartData} options={options} />;
};

export default MonthlyBarChart;
