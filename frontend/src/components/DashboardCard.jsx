// components/DashboardCard.jsx
// A reusable card used to show a single summary stat (e.g. Total Income).

import "./DashboardCard.css";

const DashboardCard = ({ title, value, color, icon }) => {
  return (
    <div className="dashboard-card" style={{ borderTop: `4px solid ${color}` }}>
      <div className="dashboard-card-icon" style={{ backgroundColor: color }}>
        {icon}
      </div>
      <div>
        <p className="dashboard-card-title">{title}</p>
        <h3 className="dashboard-card-value">{value}</h3>
      </div>
    </div>
  );
};

export default DashboardCard;
