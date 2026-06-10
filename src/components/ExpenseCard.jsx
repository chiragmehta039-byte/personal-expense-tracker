function ExpenseCard({ expense, onDelete }) {
  return (
    <div className="expense-card">
      <h3>{expense.title}</h3>

      <p>
        <strong>Amount:</strong> ₹{expense.amount}
      </p>

      <p>
        <strong>Category:</strong> {expense.category}
      </p>

      <p>
        <strong>Date:</strong> {expense.date}
      </p>

      <button
        className="delete-btn"
        onClick={() => onDelete(expense.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default ExpenseCard;