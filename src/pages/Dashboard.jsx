import SummaryCard from "../components/SummaryCard";
import useExpenses from "../hooks/useExpenses";
import useExpenseAnalytics from "../hooks/useExpenseAnalytics";

function Dashboard() {

  const { expenses } = useExpenses();

  const {
    totalExpense,
    highestExpense,
    totalCategories
  } = useExpenseAnalytics(expenses);

  return (
    <div className="dashboard-container">

      <h1>Expense Dashboard</h1>

      <div className="summary-grid">

        <SummaryCard
          title="Total Expenses"
          value={`₹${totalExpense}`}
        />

        <SummaryCard
          title="Highest Expense"
          value={`₹${highestExpense}`}
        />

        <SummaryCard
          title="Categories"
          value={totalCategories}
        />

        <SummaryCard
          title="Transactions"
          value={expenses.length}
        />

      </div>

    </div>
  );
}

export default Dashboard;