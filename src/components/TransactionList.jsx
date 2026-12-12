
import { Trash2, Receipt } from "lucide-react";

function TransactionList({ transactions, deleteTransaction }) {
  const money = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2
    }).format(Number(amount));

  // Empty state
  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <Receipt size={30} />
        </div>

        <h3>No transactions found</h3>
        <p>Add a transaction or change your search filters.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Transaction</th>
            <th>Category</th>
            <th>Date</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.id}>
              <td className="transaction-title">
                {transaction.title}
              </td>

              <td>
                <span className="category-badge">
                  {transaction.category}
                </span>
              </td>

              <td>{transaction.date}</td>

              <td>
                <span
                  className={`type-badge ${transaction.type.toLowerCase()}`}
                >
                  {transaction.type}
                </span>
              </td>

              <td
                className={`amount ${transaction.type.toLowerCase()}`}
              >
                {transaction.type === "Income" ? "+" : "-"}
                {money(transaction.amount)}
              </td>

              <td>
                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => deleteTransaction(transaction.id)}
                  title="Delete transaction"
                  aria-label={`Delete ${transaction.title}`}
                >
                  <Trash2 size={17} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionList;
