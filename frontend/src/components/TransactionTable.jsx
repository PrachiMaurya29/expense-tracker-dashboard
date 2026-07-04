// components/TransactionTable.jsx
// Reusable table used on Income, Expenses, and Transactions pages.
// It receives an already-filtered list of transactions to display.

import "./TransactionTable.css";

const TransactionTable = ({ transactions, onEdit, onDelete }) => {
  if (transactions.length === 0) {
    return <p className="table-empty">No transactions found.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="transaction-table">
        <thead>
          <tr>
            <th>Type</th>
            <th>Title</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((item) => (
            <tr key={item._id}>
              <td>
                <span
                  className={`badge ${item.type === "income" ? "badge-income" : "badge-expense"}`}
                >
                  {item.type === "income" ? "Income" : "Expense"}
                </span>
              </td>
              <td>{item.title}</td>
              <td>{item.category || "-"}</td>
              <td className={item.type === "income" ? "text-income" : "text-expense"}>
                {item.type === "income" ? "+" : "-"}₹{item.amount.toFixed(2)}
              </td>
              <td>{new Date(item.date).toLocaleDateString()}</td>
              <td>
                <button className="icon-btn edit-btn" onClick={() => onEdit(item)}>
                  ✏️
                </button>
                <button className="icon-btn delete-btn" onClick={() => onDelete(item)}>
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
