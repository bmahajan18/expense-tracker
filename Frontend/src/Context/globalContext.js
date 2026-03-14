import React from "react";
import { useState, useContext } from "react";
import axios from "axios";

// Configure axios to use proxy which forwards /api to backend
const API_URL = "/api/v1";

const GlobalContext = React.createContext()

export const GlobalProvider = ({ children }) => {
    const [incomes, setIncomes] = useState([]);
    const [expenses, setExpenses] = useState([]);
    const [error, setError] = useState(null);

    // Helper to add auth header to axios requests
    const getAuthHeaders = () => {
        const token = localStorage.getItem('token');
        console.log('Auth Token:', token ? 'Present' : 'Missing');
        return token ? { Authorization: `Bearer ${token}` } : {};
    };

    const addIncome = async (income) => {
        console.log('addIncome called with:', income);
        
        // Convert amount to number before sending
        const incomeData = {
            ...income,
            amount: parseFloat(income.amount)
        };
        console.log('Sending income data to:', `${API_URL}/add-income`);
        console.log('Income data:', incomeData);
        
        try {
            const response = await axios.post(`${API_URL}/add-income`, incomeData, {
                headers: getAuthHeaders()
            });
            console.log('Income added successfully:', response.data);
            getIncomes();
            return response.data;
        } catch (err) {
            console.error('Add income error:', err);
            console.error('Error response:', err.response?.data);
            const errorMsg = err.response?.data?.message || err.message || 'Error adding income';
            setError(errorMsg);
            throw new Error(errorMsg);
        }
    }
    
    const getIncomes = async () => {
        console.log('Fetching incomes from:', `${API_URL}/get-incomes`);
        try {
            const response = await axios.get(`${API_URL}/get-incomes`, {
                headers: getAuthHeaders()
            });
            console.log('Incomes response:', response.data);
            setIncomes(response.data)
        } catch (err) {
            console.error('getIncomes error:', err.message, err.response?.status);
        }
    }
    
    const deleteIncome = async (id) => {
        try {
            await axios.delete(`${API_URL}/delete-income/${id}`, {
                headers: getAuthHeaders()
            });
            getIncomes()
        } catch (err) {
            setError(err.response?.data?.message || 'Error deleting income')
        }
    }

    const totalIncome = () => {
        let totalIncome = 0;
        incomes.forEach((income) => {
            totalIncome = totalIncome + income.amount;
        })
        return totalIncome;
    }
    
    const addExpense = async (expense) => {
        console.log('addExpense called with:', expense);
        
        // Convert amount to number before sending
        const expenseData = {
            ...expense,
            amount: parseFloat(expense.amount)
        };
        console.log('Sending expense data to:', `${API_URL}/add-expense`);
        console.log('Expense data:', expenseData);
        
        try {
            const response = await axios.post(`${API_URL}/add-expense`, expenseData, {
                headers: getAuthHeaders()
            });
            console.log('Expense added successfully:', response.data);
            getExpenses();
            return response.data;
        } catch (err) {
            console.error('Add expense error:', err);
            console.error('Error response:', err.response?.data);
            const errorMsg = err.response?.data?.message || err.message || 'Error adding expense';
            setError(errorMsg);
            throw new Error(errorMsg);
        }
    }
    
    const getExpenses = async () => {
        console.log('Fetching expenses from:', `${API_URL}/get-expenses`);
        try {
            const response = await axios.get(`${API_URL}/get-expenses`, {
                headers: getAuthHeaders()
            });
            console.log('Expenses response:', response.data);
            setExpenses(response.data)
        } catch (err) {
            console.error('getExpenses error:', err.message, err.response?.status);
        }
    }
    
    const deleteExpense = async (id) => {
        try {
            await axios.delete(`${API_URL}/delete-expense/${id}`, {
                headers: getAuthHeaders()
            });
            getExpenses()
        } catch (err) {
            setError(err.response?.data?.message || 'Error deleting expense')
        }
    }

    const totalExpenses = () => {
        let totalExpenses = 0;
        expenses.forEach((expense) => {
            totalExpenses = totalExpenses + expense.amount;
        })
        return totalExpenses;
    }
    
    const totalBalance = () => {
        return totalIncome() - totalExpenses();
    }

    const transactionHistory = () => {
        const history = [...incomes, ...expenses]
        history.sort((a, b) => {
            return new Date(b.createdAt) - new Date(a.createdAt)
        })
        return history.slice(0, 3)
    }
    return (
        <GlobalContext.Provider value={{
            addIncome,
            getIncomes,
            incomes,
            expenses,
            deleteIncome,
            totalIncome,
            addExpense,
            deleteExpense,
            getExpenses,
            totalExpenses,
            totalBalance,
            transactionHistory,
            error, setError
        }}>
            {children}
        </GlobalContext.Provider>
    )
}

export const useGlobalContext = () => {
    return useContext(GlobalContext);
}

