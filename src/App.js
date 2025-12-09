import React, { useState } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [type, setType] = useState("income");
  const [transactions, setTransactions] = useState([]);

  const addTransaction = () => {
    if (!amount) return;

    const newTransaction = {
      id: Date.now(),
      type,
      amount: parseFloat(amount),
      note,
    };

    setTransactions([newTransaction, ...transactions]);
    setAmount("");
    setNote("");
  };

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <div className="container">
      <h1>Budget Tracker</h1>

      {/* Summary */}
      <div className="summary">
        <p><strong>Income:</strong> ₱{totalIncome.toFixed(2)}</p>
        <p><strong>Expenses:</strong> ₱{totalExpense.toFixed(2)}</p>
        <p><strong>Balance:</strong> ₱{balance.toFixed(2)}</p>
      </div>

      {/* Add Transaction */}
      <div className="form">
        <label>Type:</label>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <input
          type="text"
          placeholder="Note (optional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        <button onClick={addTransaction}>Add</button>
      </div>

      {/* List */}
      <h2>Transactions</h2>
      <ul className="list">
        {transactions.map((t) => (
          <li key={t.id} className={t.type === "income" ? "income" : "expense"}>
            <span>{t.note || "No note"}</span>
            <span>
              {t.type === "income" ? "+" : "-"}₱{t.amount.toFixed(2)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
