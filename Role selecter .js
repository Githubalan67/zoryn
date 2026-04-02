import React from "react";

const Insights = ({ transactions }) => {
  if (!transactions.length) return <div>No data available</div>;

  const expenses = transactions.filter(t => t.type === "expense");
  const highestCategory = expenses.reduce((a, b) => (a.amount > b.amount ? a : b), expenses[0]);

  return (
    <div className="p-4 bg-white shadow rounded mt-4">
      <h2 className="font-bold mb-2">Insights</h2>
      <p>Highest spending category: {highestCategory.category} (${highestCategory.amount})</p>
      <p>Total transactions: {transactions.length}</p>
    </div>
  );
};

export default Insights;
