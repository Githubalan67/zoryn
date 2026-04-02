import React, { useState } from "react";

const Transactions = ({ transactions, role, setTransactions }) => {
  const [filter, setFilter] = useState("");

  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(filter.toLowerCase())
  );

  const addTransaction = () => {
    const newTx = { id: Date.now(), date: "2026-04-01", amount: 50, category: "Test", type: "expense" };
    setTransactions([...transactions, newTx]);
  };

  return (
    <div className="p-4 bg-white shadow rounded mt-4">
      <h2 className="font-bold mb-2">Transactions</h2>
      <input
        type="text"
        placeholder="Filter by category..."
        className="border p-2 mb-2 w-full"
        value={filter}
        onChange={e => setFilter(e.target.value)}
      />
      <table className="w-full border">
        <thead>
          <tr>
            <th>Date</th><th>Amount</th><th>Category</th><th>Type</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(t => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td>${t.amount}</td>
              <td>{t.category}</td>
              <td>{t.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {role === "admin" && (
        <button onClick={addTransaction} className="mt-2 bg-blue-500 text-white px-4 py-2 rounded">
          ➕ Add Transaction
        </button>
      )}
    </div>
  );
};

export default Transactions;
