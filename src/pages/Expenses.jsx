import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import SearchBar from "../components/SearchBar";

import useExpenses from "../hooks/useExpenses";
import useSearch from "../hooks/useSearch";

function Expenses() {

  const {
    expenses,
    loading,
    createExpense,
    removeExpense
  } = useExpenses();

  const {
    searchTerm,
    setSearchTerm,
    filteredExpenses
  } = useSearch(expenses);

  return (
    <div className="expenses-page">

      <h1>Manage Expenses</h1>

      <ExpenseForm
        onAddExpense={createExpense}
      />

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {loading ? (
        <h2>Loading...</h2>
      ) : (
        <ExpenseList
          expenses={filteredExpenses}
          onDelete={removeExpense}
        />
      )}

    </div>
  );
}

export default Expenses;