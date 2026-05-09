import API from "./axios";

export const getExpenses = async () => {
    return await API.get("/expenses");
};

export const getExpenseById = async (id) => {
    return await API.get(`/expenses/${id}`);
};

export const addExpense = async (formData) => {
    return await API.post("/expenses", formData);
};

export const updateExpense = async (id, formData) => {
    return await API.put(`/expenses/${id}`, formData);
};

export const deleteExpense = async (id) => {
    return await API.delete(`/expenses/${id}`);
};
