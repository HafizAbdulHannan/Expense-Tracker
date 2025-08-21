import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem("darkMode");
    return savedMode === "true";
  });

  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
  localStorage.setItem('darkMode', darkMode);

  if (darkMode) {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
}, [darkMode]);

  const addExpense = () => {
    if (!name || !amount) return;
    setExpenses([...expenses, { id: Date.now(), name, amount: parseFloat(amount) }]);
    setName("");
    setAmount("");
  };

  const deleteExpenses = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <button className="toggle-btn" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>
      <h1>💰 Expense Tracker</h1>
      <div className="input-section">
        <input
          type="text"
          placeholder="Expense name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount..."
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button onClick={addExpense}>Add</button>
      </div>
      <h3>Total: ${total}</h3>
      <ul>
        {expenses.map((exp) => (
          <li key={exp.id}>
            {exp.name} - ${exp.amount}
            <button onClick={() => deleteExpenses(exp.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;