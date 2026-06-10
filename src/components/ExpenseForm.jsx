import { useState } from "react";

function ExpenseForm({ onAddExpense }) {
  const [expense, setExpense] = useState({
    title: "",
    amount: "",
    category: "",
    date: ""
  });

  const handleChange = (e) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onAddExpense({
      ...expense,
      amount: Number(expense.amount)
    });

    setExpense({
      title: "",
      amount: "",
      category: "",
      date: ""
    });
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        placeholder="Expense Title"
        value={expense.title}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="amount"
        placeholder="Amount"
        value={expense.amount}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={expense.category}
        onChange={handleChange}
        required
      />

      <input
        type="date"
        name="date"
        value={expense.date}
        onChange={handleChange}
        required
      />

      <button type="submit">
        Add Expense
      </button>
    </form>
  );
}

export default ExpenseForm;