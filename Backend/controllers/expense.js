const Expense = require("../models/expenseModel")

exports.addExpense=async(req, res) => {
    const {title,amount,category,description,date} = req.body
    
    // Validation - check BEFORE creating object
    if(!title||!description||!date||!category){
        return res.status(400).json({message:"All fields required!"})
    }
    
    if(!amount || amount <= 0 || typeof amount !== 'number'){
        return res.status(400).json({message:"Amount must be a positive number!"})
    }
    
    const expense = new Expense({
        user: req.user.id,  // Add user ID from auth middleware
        title,
        amount,
        category,
        description,
        date
    })
    
    try{
        await expense.save()
        res.status(200).json({message:"Expense added successfully"})
    }catch(e){
        console.error("Expense Save Error:", e);
        res.status(500).json({message:"Server Error: " + e.message})
    }
    console.log(expense)
}

exports.getExpenses=async(req, res) => {
    try{
        // Filter by user ID
        const expenses = await Expense.find({ user: req.user.id }).sort({createdAt:-1})
        res.status(200).json(expenses)
    }catch(e){
        console.error("GetExpenses Error:", e);
        res.status(500).json({message:"Server Error: " + e.message})
    }
}

exports.deleteExpense=async(req, res) => {
    const {id} = req.params
    try{
        // Filter by user ID
        const deleted = await Expense.findOneAndDelete({ _id: id, user: req.user.id })
        res.status(200).json({message:"Expense deleted successfully"})
    }catch(e){
        console.error("DeleteExpense Error:", e);
        res.status(500).json({message:"Server Error: " + e.message})
    }
}
