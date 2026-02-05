const router = require("express").Router();
const {addIncome,getIncomes, deleteIncome} = require("../controllers/income");
const {addExpense, getExpenses, deleteExpense} = require("../controllers/expense");
const protect = require("../middleware/auth");

// Debug middleware
const debugRoute = (req, res, next) => {
    console.log(`[ROUTE] ${req.method} ${req.originalUrl}`);
    next();
};

// All transaction routes require authentication
router.post('/add-income', debugRoute, protect, addIncome);
router.get('/get-incomes', debugRoute, protect, getIncomes);
router.delete('/delete-income/:id', debugRoute, protect, deleteIncome);
router.post('/add-expense', debugRoute, protect, addExpense);
router.get('/get-expenses', debugRoute, protect, getExpenses);
router.delete('/delete-expense/:id', debugRoute, protect, deleteExpense);

module.exports = router;
