import api from "./api";

/**
 * Get all expenses
 */
export const getExpenses = () => {
  return api.get("/expenses");
};

/**
 * Get expense by id
 */
export const getExpenseById = (id) => {
  return api.get(`/expenses/${id}`);
};

/**
 * Add expense
 */
export const addExpense = (expense) => {
  return api.post(
    "/expenses",
    expense
  );
};

/**
 * Update expense
 */
export const updateExpense = (
  id,
  expense
) => {
  return api.put(
    `/expenses/${id}`,
    expense
  );
};

/**
 * Delete expense
 */
export const deleteExpense = (
  id
) => {
  return api.delete(
    `/expenses/${id}`
  );
};