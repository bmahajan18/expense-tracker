const Income = require("../models/incomeModel")

exports.addIncome = async (req, res) => {
    const { title, amount, category, description, date } = req.body
    
    // Convert amount to number explicitly
    const amountNum = parseFloat(amount);
    
    // Validation - check BEFORE creating object
    if (!title || !description || !date || !category) {
        return res.status(400).json({ message: "All fields required!" })
    }
    
    if (!amountNum || amountNum <= 0 || isNaN(amountNum)) {
        return res.status(400).json({ message: "Amount must be a positive number!" })
    }
    
    const income = new Income({
        user: req.user.id,  // Add user ID from auth middleware
        title,
        amount: amountNum,  // Use the converted number
        category,
        description,
        date: new Date(date)  // Ensure date is a Date object
    })
    
    try {
        await income.save()
        console.log("Income added successfully:", income);
        res.status(200).json({ message: "Income added successfully" })
    } catch (e) {
        console.error("Income Save Error:", e);
        res.status(500).json({ message: "Server Error: " + e.message })
    }
}

exports.getIncomes = async (req, res) => {
    try {
        // Filter by user ID
        const incomes = await Income.find({ user: req.user.id }).sort({ createdAt: -1 })
        res.status(200).json(incomes)
    } catch (e) {
        console.error("GetIncomes Error:", e);
        res.status(500).json({ message: "Server Error: " + e.message })
    }
}

exports.deleteIncome = async (req, res) => {
    const { id } = req.params
    try {
        // Filter by user ID
        const deleted = await Income.findOneAndDelete({ _id: id, user: req.user.id })
        if (!deleted) {
            return res.status(404).json({ message: "Income not found" })
        }
        res.status(200).json({ message: "Income deleted successfully" })
    } catch (e) {
        console.error("DeleteIncome Error:", e);
        res.status(500).json({ message: "Server Error: " + e.message })
    }
}

