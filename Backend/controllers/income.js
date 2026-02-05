const Income = require("../models/incomeModel")

exports.addIncome=async(req, res) => {
    const {title,amount,category,description,date} = req.body
    const income = new Income({
        user: req.user.id,  // Add user ID from auth middleware
        title,
        amount,
        category,
        description,
        date
    })
    try{
        if(!title||!description||!date||!category){
            return res.status(400).json({message:"All fields required!"})
        }
        if(amount <= 0 || typeof amount !== 'number'){
            return res.status(400).json({message:"Amount must be a positive number!"})
        }
        await income.save()
        res.status(200).json({message:"Income added successfully"})
    }catch(e){
        console.error("Income Error:", e);
        res.status(500).json({message:"Server Error: " + e.message})
    }
    console.log(income)
}

exports.getIncomes=async(req, res) => {
    try{
        // Filter by user ID
        const incomes = await Income.find({ user: req.user.id }).sort({createdAt:-1})
        res.status(200).json(incomes)
    }catch(e){
        console.error("GetIncomes Error:", e);
        res.status(500).json({message:"Server Error: " + e.message})
    }
}

exports.deleteIncome=async(req, res) => {
    const {id} = req.params
    try{
        // Filter by user ID
        const deleted = await Income.findOneAndDelete({ _id: id, user: req.user.id })
        res.status(200).json({message:"Income deleted successfully"})
    }catch(e){
        console.error("DeleteIncome Error:", e);
        res.status(500).json({message:"Server Error: " + e.message})
    }
}

