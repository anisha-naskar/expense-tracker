
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank
} from "lucide-react";

function SummaryCards({ income, expenses, balance }) {
  const money = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2
    }).format(amount);

  const cards = [
    {
      title: "Total Balance",
      amount: balance,
      description: "Income minus expenses",
      icon: Wallet,
      style: "pink-card"
    },
    {
      title: "Total Income",
      amount: income,
      description: "Money received this month",
      icon: TrendingUp,
      style: "green-card"
    },
    {
      title: "Total Expenses",
      amount: expenses,
      description: "Money spent this month",
      icon: TrendingDown,
      style: "orange-card"
    },
    {
      title: "Savings",
      amount: Math.max(balance, 0),
      description: "Positive remaining balance",
      icon: PiggyBank,
      style: "purple-card"
    }
  ];

  return (
    <section className="summary-grid">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            className={`summary-card ${card.style}`}
            key={card.title}
          >
            <div className="summary-top">
              <span>{card.title}</span>

              <div className="summary-icon">
                <Icon />
              </div>
            </div>

            <h2>{money(card.amount)}</h2>
            <p>{card.description}</p>
          </div>
        );
      })}
    </section>
  );
}

export default SummaryCards;
