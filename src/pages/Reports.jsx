import useExpenses from "../hooks/useExpenses";
import useExpenseAnalytics from "../hooks/useExpenseAnalytics";

function Reports() {

  const { expenses } = useExpenses();

  const {
    totalExpense,
    highestExpense,
    totalCategories
  } = useExpenseAnalytics(expenses);

  const averageExpense =
    expenses.length > 0
      ? (
          totalExpense /
          expenses.length
        ).toFixed(2)
      : 0;

  return (
    <div className="reports-page">

      <h1>Expense Reports</h1>

      <div className="report-card">

        <h3>Total Expenses</h3>
        <p>₹{totalExpense}</p>

      </div>

      <div className="report-card">

        <h3>Highest Expense</h3>
        <p>₹{highestExpense}</p>

      </div>

      <div className="report-card">

        <h3>Average Expense</h3>
        <p>₹{averageExpense}</p>

      </div>

      <div className="report-card">

        <h3>Total Categories</h3>
        <p>{totalCategories}</p>

      </div>

    </div>
  );
}

export default Reports;