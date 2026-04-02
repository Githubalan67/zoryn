import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import RoleSelector from "./components/RoleSelector";
import { transactions as initialData } from "./data";

function App() {
  const [transactions, setTransactions] = useState(initialData);
  const [role, setRole] = useState("viewer");

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4">Finance Dashboard</h1>
      <RoleSelector role={role} setRole={setRole} />
      <Dashboard transactions={transactions} />
      <Transactions transactions={transactions} role={role} setTransactions={setTransactions} />
      <Insights transactions={transactions} />
    </div>
  );
}

export default App;
