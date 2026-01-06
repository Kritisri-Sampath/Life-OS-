import React, { useState } from "react";

export default function Finance() {
  const [income, setIncome] = useState("");
  const [expense, setExpense] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [report, setReport] = useState(null);

  const handleAddTransaction = () => {
    if (!expense.trim()) return;
    setTransactions([
      ...transactions,
      { text: expense, amount: Number(expense.split(":")[1]) || 0 },
    ]);
    setExpense("");
  };

  const handleGenerateReport = () => {
    const totalIncome = Number(income) || 0;
    const totalExpense = transactions.reduce((acc, t) => acc + t.amount, 0);
    const savings = totalIncome - totalExpense;

    setReport({ totalIncome, totalExpense, savings });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(120deg,#6366f1,#a78bfa,#f472b6,#fb923c)",
        backgroundSize: "300% 300%",
        animation: "gradientBG 12s ease infinite",
        color: "white",
      }}
    >
      <style>{`
        @keyframes gradientBG {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .finance-container {
          width: 90%;
          max-width: 700px;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(12px);
          border-radius: 20px;
          padding: 20px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.4);
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        input {
          width: 100%;
          padding: 12px;
          border: none;
          border-radius: 12px;
          margin-bottom: 10px;
          background: rgba(255,255,255,0.15);
          color: white;
          font-size: 1rem;
        }
        input:focus { outline: none; background: rgba(255,255,255,0.25); }
        button {
          padding: 12px;
          background: #4ade80;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          font-weight: bold;
          transition: 0.2s;
          margin-top: 6px;
        }
        button:hover { background: #22c55e; }
        .transactions {
          max-height: 150px;
          overflow-y: auto;
          padding: 8px;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 12px;
        }
        .transaction {
          background: rgba(255,255,255,0.2);
          padding: 8px;
          border-radius: 8px;
          margin-bottom: 6px;
        }
        .report {
          margin-top: 20px;
          padding: 15px;
          background: rgba(16,185,129,0.7);
          border-radius: 12px;
          text-align: center;
        }
        .progress-bar {
          height: 20px;
          border-radius: 10px;
          overflow: hidden;
          background: rgba(255,255,255,0.2);
          margin-top: 10px;
        }
        .progress-fill {
          height: 100%;
          background: #f87171;
          transition: width 0.5s ease;
        }
      `}</style>

      <div className="finance-container">
        <h2 style={{ textAlign: "center", fontSize: "1.5rem", fontWeight: "bold" }}>
          💰 Finance Tracker
        </h2>

        {/* Income Input */}
        <input
          type="number"
          placeholder="Enter Monthly Income (₹)"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
        />

        {/* Add Expense */}
        <input
          type="text"
          placeholder='Add Expense (Ex: Food:200)'
          value={expense}
          onChange={(e) => setExpense(e.target.value)}
        />
        <button onClick={handleAddTransaction}>➕ Add Expense</button>

        {/* Expense List */}
        <div className="transactions">
          <h4>📊 Expense Log</h4>
          {transactions.length === 0 && <p>No expenses yet.</p>}
          {transactions.map((t, i) => (
            <div key={i} className="transaction">
              {t.text} — ₹{t.amount}
            </div>
          ))}
        </div>

        {/* Generate Report */}
        <button onClick={handleGenerateReport}>📑 Generate Report</button>

        {report && (
          <div className="report">
            <h3>📅 Monthly Report</h3>
            <p>Income: ₹{report.totalIncome}</p>
            <p>Expenses: ₹{report.totalExpense}</p>
            <p>Savings: ₹{report.savings}</p>

            {/* Progress Bar */}
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${Math.min(
                    (report.totalExpense / report.totalIncome) * 100,
                    100
                  )}%`,
                }}
              ></div>
            </div>
            <small>
              {Math.round(
                (report.totalExpense / report.totalIncome) * 100
              ) || 0}
              % of income spent
            </small>
          </div>
        )}
      </div>
    </div>
  );
}
