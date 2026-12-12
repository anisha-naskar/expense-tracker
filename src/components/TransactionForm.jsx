
import { Plus, ArrowDownRight, ArrowUpRight } from "lucide-react";

const expenseCategories = [
  "Food",
  "Shopping",
  "Transport",
  "Bills",
  "Entertainment",
  "Health",
  "Education",
  "Other"
];

const incomeCategories = [
  "Salary",
  "Freelance",
  "Investment",
  "Other"
];

function TransactionForm({ form, setForm, addTransaction }) {
  const categories =
    form.type === "Expense"
      ? expenseCategories
      : incomeCategories;

  return (
    <div className="panel form-panel">
      <div className="panel-heading">
        <div>
          <h3>Add Transaction</h3>
          <p>Record your income or expenses</p>
        </div>

        <div className="heading-icon">
          <Plus />
        </div>
      </div>

      <form onSubmit={addTransaction}>
        {/* Transaction Type */}
        <div className="type-toggle">
          <button
            type="button"
            className={
              form.type === "Expense" ? "selected expense" : ""
            }
            onClick={() =>
              setForm({
                ...form,
                type: "Expense",
                category: "Food"
              })
            }
          >
            <ArrowDownRight size={17} />
            Expense
          </button>

          <button
            type="button"
            className={
              form.type === "Income" ? "selected income" : ""
            }
            onClick={() =>
              setForm({
                ...form,
                type: "Income",
                category: "Salary"
              })
            }
          >
            <ArrowUpRight size={17} />
            Income
          </button>
        </div>

        {/* Transaction Name */}
        <label>Transaction Name</label>
        <input
          type="text"
          placeholder="e.g. Grocery shopping"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
          required
        />

        {/* Amount */}
        <label>Amount (₹)</label>
        <input
          type="number"
          placeholder="Enter amount"
          min="0.01"
          step="0.01"
          value={form.amount}
          onChange={(e) =>
            setForm({ ...form, amount: e.target.value })
          }
          required
        />

        {/* Category */}
        <label>Category</label>
        <select
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        {/* Date */}
        <label>Date</label>
        <input
          type="date"
          value={form.date}
          onChange={(e) =>
            setForm({ ...form, date: e.target.value })
          }
          required
        />

        {/* Submit */}
        <button className="add-btn" type="submit">
          <Plus size={19} />
          Add Transaction
        </button>
      </form>
    </div>
  );
}

export default TransactionForm;
