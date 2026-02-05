import React from "react";
import {useState, useContext} from "react";
import axios from "axios";
import Expenses from "../Components/Expenses/expenses";

// Use relative URL since we have proxy configured in package.json
// The proxy rewrites /api to /api/v1, so we use /api here
const BASE_URL = "/api/";

// Create axios instance with auth header
const authAxios = axios.create({
    baseURL: BASE_URL
});

// Add auth token to requests
authAxios.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

const GlobalContext = React.createContext()

export const GlobalProvider = ({ children }) => {
    const [incomes,setIncomes] = useState([]);
    const [expenses,setExpenses] = useState([]);
    const [error,setError] = useState(null);


    const addIncome = async (income) => {
        // Convert amount to number before sending
        const incomeData = {
            ...income,
            amount: parseFloat(income.amount)
        };
        const response = await authAxios.post(`${BASE_URL}add-income`, incomeData)
            .catch((err) =>{
                setError(err.response?.data?.message || 'Error adding income')
            })
        if (response) {
            getIncomes()
        }
    }
    const getIncomes = async () => {
        console.log('Fetching incomes from:', `${BASE_URL}get-incomes`);
        try {
            const response = await authAxios.get(`${BASE_URL}get-incomes`)
            console.log('Incomes response:', response.data);
            setIncomes(response.data)
        } catch (err) {
            console.error('getIncomes error:', err.message, err.response?.status);
        }
    }
    const deleteIncome = async(id) =>{
        const res = await authAxios.delete(`${BASE_URL}delete-income/${id}`)
        getIncomes()
    }

    const totalIncome = () =>{
        let totalIncome = 0;
        incomes.forEach((income) =>{
            totalIncome=totalIncome+income.amount;
        })
        return totalIncome;
    }
    const addExpense = async (expense) => {
        // Convert amount to number before sending
        const expenseData = {
            ...expense,
            amount: parseFloat(expense.amount)
        };
        const response = await authAxios.post(`${BASE_URL}add-expense`, expenseData)
            .catch((err) =>{
                setError(err.response?.data?.message || 'Error adding expense')
            })
        if (response) {
            getExpenses()
        }
    }
    const getExpenses = async () => {
        console.log('Fetching expenses from:', `${BASE_URL}get-expenses`);
        try {
            const response = await authAxios.get(`${BASE_URL}get-expenses`)
            console.log('Expenses response:', response.data);
            setExpenses(response.data)
        } catch (err) {
            console.error('getExpenses error:', err.message, err.response?.status);
        }
    }
    const deleteExpense = async(id) =>{
        const res = await authAxios.delete(`${BASE_URL}delete-expense/${id}`)
        getExpenses()
    }

    const totalExpenses = () =>{
        let totalExpenses = 0;
        expenses.forEach((expense) =>{
            totalExpenses=totalExpenses+expense.amount;
        })
        return totalExpenses;
    }
    const totalBalance=()=>{
        return totalIncome() - totalExpenses();
    }

    const transactionHistory=()=>{
        const history=[...incomes,...expenses]
        history.sort((a,b)=>{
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
            error,setError
        }}>
            {children}
        </GlobalContext.Provider>
    )
}

export const useGlobalContext = () => {
    return useContext(GlobalContext);
}
