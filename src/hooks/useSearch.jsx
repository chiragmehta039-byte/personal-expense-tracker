import { useState } from "react";

const useSearch = (
  expenses
) => {
  const [searchTerm,
    setSearchTerm] = useState("");

  const filteredExpenses =
    expenses.filter((expense) =>
      expense.title
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )
    );

  return {
    searchTerm,
    setSearchTerm,
    filteredExpenses
  };
};

export default useSearch;