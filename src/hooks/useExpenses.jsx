import { useEffect, useState } from "react";
import {
  getExpenses,
  addExpense,
  deleteExpense
} from "../services/expenseService";

const useExpenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load all expenses
  const loadExpenses = async () => {
    try {
      setLoading(true);

      const response = await getExpenses();

      setExpenses(response.data);
    } catch (error) {
      console.error(
        "Error fetching expenses:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  // Add expense
  const createExpense = async (expense) => {
    try {
      await addExpense(expense);

      await loadExpenses();
    } catch (error) {
      console.error(
        "Error adding expense:",
        error
      );
    }
  };

  // Delete expense
  const removeExpense = async (id) => {
    try {
      await deleteExpense(id);

      await loadExpenses();
    } catch (error) {
      console.error(
        "Error deleting expense:",
        error
      );
    }
  };

  // Total expense
  const getTotalExpense = () => {
    return expenses.reduce(
      (total, expense) =>
        total + Number(expense.amount),
      0
    );
  };

  // Highest expense
  const getHighestExpense = () => {
    if (expenses.length === 0) {
      return 0;
    }

    return Math.max(
      ...expenses.map((expense) =>
        Number(expense.amount)
      )
    );
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  return {
    expenses,
    loading,
    createExpense,
    removeExpense,
    getTotalExpense,
    getHighestExpense,
    loadExpenses
  };
};

export default useExpenses;