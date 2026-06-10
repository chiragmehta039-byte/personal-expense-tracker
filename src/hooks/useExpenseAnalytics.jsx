const useExpenseAnalytics = (
  expenses
) => {

  const totalExpense =
    expenses.reduce(
      (sum, expense) =>
        sum + Number(expense.amount),
      0
    );

  const highestExpense =
    expenses.length > 0
      ? Math.max(
          ...expenses.map((expense) =>
            Number(expense.amount)
          )
        )
      : 0;

  const totalCategories =
    new Set(
      expenses.map(
        (expense) =>
          expense.category
      )
    ).size;

  return {
    totalExpense,
    highestExpense,
    totalCategories
  };
};

export default useExpenseAnalytics;