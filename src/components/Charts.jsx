
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  LineChart,
  Line
} from "recharts";

const colors = [
  "#FF7DB0",
  "#FFB6CE",
  "#B99BEA",
  "#82B9E8",
  "#83CDB1",
  "#FFD28C",
  "#F28F9D",
  "#A9A1ED",
  "#F6A66F",
  "#78C7CF",
  "#C6A1B8"
];

const money = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
  }).format(amount);

function Charts({ pieData, barData, lineData }) {
  return (
    <>
      <section className="content-grid">
        {/* Pie Chart */}
        <div className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <h3>Expense Categories</h3>
              <p>Where your money goes</p>
            </div>
          </div>

          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={65}
                  outerRadius={100}
                  paddingAngle={4}
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={colors[index % colors.length]}
                    />
                  ))}
                </Pie>

                <Tooltip formatter={(value) => money(value)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty-chart">
              No expense data available.
            </div>
          )}
        </div>

        {/* Bar Chart */}
        <div className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <h3>Income vs Expenses</h3>
              <p>Monthly financial comparison</p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => money(value)} />
              <Legend />

              <Bar
                dataKey="Income"
                fill="#72C6A0"
                radius={[6, 6, 0, 0]}
              />

              <Bar
                dataKey="Expenses"
                fill="#FF7DB0"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Line Chart */}
      <section className="panel wide-panel">
        <div className="panel-heading">
          <div>
            <h3>Daily Expense Trend</h3>
            <p>Your daily spending throughout the month</p>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip formatter={(value) => money(value)} />

            <Line
              type="monotone"
              dataKey="amount"
              name="Daily Expenses"
              stroke="#FF7DB0"
              strokeWidth={3}
              dot={{ r: 3, fill: "#FF7DB0" }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </section>
    </>
  );
}

export default Charts;
