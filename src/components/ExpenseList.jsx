import ExpenseCard from "./ExpenseCard";

function ExpenseList({
  expenses,
  onDelete
}) {
  if (expenses.length === 0) {
    return (
      <h3>No Expenses Found</h3>
    );
  }

  return (
    <div className="expense-grid">
      {expenses.map((expense) => (
        <ExpenseCard
          key={expense.id}
          expense={expense}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default ExpenseList;