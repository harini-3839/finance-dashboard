import { LineChart, Line, XAxis, YAxis } from "recharts";
import { useState, useEffect } from "react";
import { transactions } from "./data/mockData";

function App() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [role, setRole] = useState("viewer");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const monthlyTotal = transactions.reduce((sum, t) => sum + t.amount, 0);

  const expenseByCategory = {};
  transactions.forEach((t) => {
    if (t.type === "expense") {
      expenseByCategory[t.category] =
        (expenseByCategory[t.category] || 0) + t.amount;
    }
  });

  const highestCategory =
    Object.keys(expenseByCategory).length > 0
      ? Object.keys(expenseByCategory).reduce((a, b) =>
          expenseByCategory[a] > expenseByCategory[b] ? a : b
        )
      : "N/A";

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  const filtered = transactions.filter(
    (t) =>
      (filter === "all" || t.type === filter) &&
      t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        background: "#0f172a",
        minHeight: "100vh",
        padding: isMobile ? "15px" : "30px",
        fontFamily: "Arial",
        color: "#e5e7eb",
      }}
    >
      {/* Title */}
      <h1 style={{ textAlign: "center", color: "#a5b4fc" }}>
        Finance Dashboard
      </h1>

      {/* Search + Role */}
      <div
        style={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          justifyContent: "center",
          gap: "10px",
          marginTop: "15px",
        }}
      >
        <input
          placeholder="Search category"
          style={{
            padding: "8px",
            width: isMobile ? "100%" : "220px",
            borderRadius: "6px",
            border: "none",
            background: "#e0e7ff",
          }}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "none",
            background: "#e0e7ff",
          }}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {/* Cards */}
      <div
        style={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          gap: "20px",
          marginTop: "25px",
        }}
      >
        <div
          style={{
            flex: 1,
            padding: "20px",
            background: "#bfdbfe",
            borderRadius: "12px",
            color: "#1e3a8a",
            textAlign: "center",
          }}
        >
          <h3>Balance</h3>
          <p>{balance}</p>
        </div>

        <div
          style={{
            flex: 1,
            padding: "20px",
            background: "#bbf7d0",
            borderRadius: "12px",
            color: "#065f46",
            textAlign: "center",
          }}
        >
          <h3>Income</h3>
          <p>{income}</p>
        </div>

        <div
          style={{
            flex: 1,
            padding: "20px",
            background: "#fecdd3",
            borderRadius: "12px",
            color: "#7f1d1d",
            textAlign: "center",
          }}
        >
          <h3>Expense</h3>
          <p>{expense}</p>
        </div>
      </div>

      {/* Insights */}
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <p>Top Spending Category: {highestCategory}</p>
        <p>Total This Month: {monthlyTotal}</p>
      </div>

      {/* Filter */}
      <div style={{ textAlign: "center", marginTop: "15px" }}>
        {["all", "income", "expense"].map((type) => (
          <button
            key={type}
            style={{
              margin: "5px",
              padding: "8px 14px",
              borderRadius: "6px",
              border: "none",
              background: "#a5b4fc",
              color: "#1e293b",
            }}
            onClick={() => setFilter(type)}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Admin Button */}
      {role === "admin" && (
        <div style={{ textAlign: "center" }}>
          <button
            style={{
              marginTop: "10px",
              padding: "10px",
              borderRadius: "6px",
              background: "#818cf8",
              color: "#1e293b",
              border: "none",
            }}
          >
            Add Transaction
          </button>
        </div>
      )}

      {/* List */}
      <div style={{ marginTop: "20px" }}>
        {filtered.map((t) => (
          <div
            key={t.id}
            style={{
              padding: "12px",
              margin: "6px 0",
              borderRadius: "8px",
              background: "#1e293b",
            }}
          >
            {t.date} — {t.category} — {t.amount} — {t.type}
          </div>
        ))}
      </div>

      {/* Chart */}
      <h3 style={{ marginTop: "25px", textAlign: "center" }}>
        Transaction Overview
      </h3>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <LineChart
          width={isMobile ? 300 : 700}
          height={isMobile ? 200 : 300}
          data={filtered}
        >
          <XAxis dataKey="date" stroke="#e5e7eb" />
          <YAxis stroke="#e5e7eb" />
          <Line dataKey="amount" stroke="#a5b4fc" strokeWidth={2} />
        </LineChart>
      </div>
    </div>
  );
}

export default App;