
import { useState, useEffect, useMemo } from "react";

import { Search, Download, CalendarDays } from "lucide-react";

import Sidebar from "./components/Sidebar";
import SummaryCards from "./components/SummaryCards";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Charts from "./components/Charts";

const categories = [
  "Food",
  "Shopping",
  "Transport",
  "Bills",
  "Entertainment",
  "Health",
  "Education",
  "Salary",
  "Freelance",
  "Investment",
  "Other"
];

// Get today's date in local time
const getToday = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const today = getToday();

function App() {
  // Transactions saved in localStorage
  const [transactions, setTransactions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("pinkExpenses")) || [];
    } catch {
      return [];
    }
  });

  // Transaction form
  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "Expense",
    category: "Food",
    date: today
  });

  // Other states
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedMonth, setSelectedMonth] = useState(
    today.slice(0, 7)
  );
  const [activePage, setActivePage] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  // Save transactions whenever they change
  useEffect(() => {
    localStorage.setItem(
      "pinkExpenses",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  // Transactions for selected month
  const monthlyTransactions = useMemo(() => {
    return transactions.filter(
      (t) => t.date.startsWith(selectedMonth)
    );
  }, [transactions, selectedMonth]);

  // Calculate income
  const income = monthlyTransactions
    .filter((t) => t.type === "Income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  // Calculate expenses
  const expenses = monthlyTransactions
    .filter((t) => t.type === "Expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  // Calculate balance
  const balance = income - expenses;

  // Add transaction
  const addTransaction = (e) => {
    e.preventDefault();

    if (
      !form.title.trim() ||
      !Number.isFinite(Number(form.amount)) ||
      Number(form.amount) <= 0
    ) {
      alert("Please enter a valid title and amount.");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      ...form,
      title: form.title.trim(),
      amount: Number(form.amount)
    };

    setTransactions((prev) => [
      newTransaction,
      ...prev
    ]);

    setForm({
      title: "",
      amount: "",
      type: "Expense",
      category: "Food",
      date: today
    });
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    if (window.confirm("Delete this transaction?")) {
      setTransactions((prev) =>
        prev.filter((t) => t.id !== id)
      );
    }
  };

  // Search and category filter
  const filteredTransactions = monthlyTransactions.filter((t) => {
    const matchesSearch = t.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || t.category === filter;

    return matchesSearch && matchesFilter;
  });

  // Pie chart data
  const pieData = useMemo(() => {
    return categories
      .map((category) => ({
        name: category,
        value: monthlyTransactions
          .filter(
            (t) =>
              t.type === "Expense" &&
              t.category === category
          )
          .reduce((sum, t) => sum + Number(t.amount), 0)
      }))
      .filter((item) => item.value > 0);
  }, [monthlyTransactions]);

  // Bar chart data: last six months
  const barData = useMemo(() => {
    const result = [];

    for (let i = 5; i >= 0; i--) {
      const date = new Date(
        Number(selectedMonth.slice(0, 4)),
        Number(selectedMonth.slice(5, 7)) - 1 - i,
        1
      );

      const month = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`;

      const monthItems = transactions.filter((t) =>
        t.date.startsWith(month)
      );

      result.push({
        month: date.toLocaleString("en-IN", {
          month: "short"
        }),
        Income: monthItems
          .filter((t) => t.type === "Income")
          .reduce((sum, t) => sum + Number(t.amount), 0),
        Expenses: monthItems
          .filter((t) => t.type === "Expense")
          .reduce((sum, t) => sum + Number(t.amount), 0)
      });
    }

    return result;
  }, [transactions, selectedMonth]);

  // Line chart data: daily expenses
  const lineData = useMemo(() => {
    const [year, month] = selectedMonth.split("-").map(Number);
    const days = new Date(year, month, 0).getDate();

    return Array.from({ length: days }, (_, i) => {
      const day = String(i + 1).padStart(2, "0");
      const date = `${selectedMonth}-${day}`;

      return {
        day: i + 1,
        amount: monthlyTransactions
          .filter(
            (t) =>
              t.type === "Expense" &&
              t.date === date
          )
          .reduce((sum, t) => sum + Number(t.amount), 0)
      };
    });
  }, [monthlyTransactions, selectedMonth]);

  // Export CSV
  const exportCSV = () => {
    if (transactions.length === 0) {
      alert("No transactions to export.");
      return;
    }

    const headers = [
      "Title",
      "Type",
      "Category",
      "Amount",
      "Date"
    ];

    const rows = transactions.map((t) => [
      t.title,
      t.type,
      t.category,
      t.amount,
      t.date
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value).replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "expense-tracker.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="app-container">

      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      {/* Main content */}
      <main className="main-content">

        {/* Header */}
        <header className="topbar">
          <div className="header-left">
            <button
              className="menu-button"
              onClick={() => setMenuOpen(true)}
            >
              <span className="sr-only">Open menu</span>
              <Search style={{ display: "none" }} />
              ☰
            </button>

            <div>
              <h1>
                {activePage === "Dashboard"
                  ? "My Dashboard"
                  : activePage}
              </h1>

              <p>
                Welcome back! Here's your financial overview.
              </p>
            </div>
          </div>

          <div className="header-actions">
            <label className="month-picker">
              <CalendarDays size={17} />

              <input
                type="month"
                value={selectedMonth}
                onChange={(e) =>
                  setSelectedMonth(e.target.value)
                }
              />
            </label>

            <button
              className="export-btn"
              onClick={exportCSV}
            >
              <Download size={17} />
              Export CSV
            </button>
          </div>
        </header>

        {/* Summary Cards */}
        <SummaryCards
          income={income}
          expenses={expenses}
          balance={balance}
        />

        {/* Dashboard Page */}
        {activePage === "Dashboard" && (
          <>
            <TransactionForm
              form={form}
              setForm={setForm}
              addTransaction={addTransaction}
            />

            <Charts
              pieData={pieData}
              barData={barData}
              lineData={lineData}
            />
          </>
        )}

        {/* Transactions Page */}
        {activePage === "Transactions" && (
          <section className="panel transactions-panel">
            <div className="panel-heading">
              <div>
                <h3>All Transactions</h3>
                <p>
                  Manage your income and expenses
                </p>
              </div>

              <span className="transaction-count">
                {filteredTransactions.length} Records
              </span>
            </div>

            {/* Search and Filter */}
            <div className="filter-bar">
              <div className="search-box">
                <Search size={18} />

                <input
                  type="text"
                  placeholder="Search transactions..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                />
              </div>

              <select
                value={filter}
                onChange={(e) =>
                  setFilter(e.target.value)
                }
              >
                <option value="All">All Categories</option>

                {categories.map((category) => (
                  <option
                    key={category}
                    value={category}
                  >
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Transaction List */}
            <TransactionList
              transactions={filteredTransactions}
              deleteTransaction={deleteTransaction}
            />
          </section>
        )}

        {/* Analytics Page */}
        {activePage === "Analytics" && (
          <>
            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Monthly Financial Analysis</h3>
                  <p>
                    Your income, expenses and spending patterns
                  </p>
                </div>
              </div>
            </section>

            <Charts
              pieData={pieData}
              barData={barData}
              lineData={lineData}
            />
          </>
        )}

        {/* Footer */}
        <footer className="footer">
          Made with care ♡ PennyBloom Expense Tracker
        </footer>

      </main>
    </div>
  );
}

export default App;
