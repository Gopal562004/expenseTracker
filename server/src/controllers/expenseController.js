const Expense = require("../models/Expense.model");

// ADD EXPENSE
exports.addExpense = async(req,res)=>{

    try {

        const expense = await Expense.create({
            ...req.body,
            user:req.user.id
        });

        res.status(201).json({
            success:true,
            expense
        });

    } catch (error) {

        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};


// GET ALL EXPENSES
exports.getExpenses = async(req,res)=>{
    try {

        const expenses = await Expense.find({
            user:req.user.id
        }).sort({createdAt:-1});

        res.status(200).json({
            success:true,
            expenses
        });

    } catch (error) {

        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};



// GET SINGLE EXPENSE
exports.getExpenseById = async(req,res)=>{
    try {
        const expense = await Expense.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!expense) {
            return res.status(404).json({
                success: false,
                message: "Expense not found"
            });
        }

        res.status(200).json({
            success: true,
            expense
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE EXPENSE
exports.updateExpense = async(req,res)=>{

    try {

        const expense =
            await Expense.findOneAndUpdate(
                { _id: req.params.id, user: req.user.id },
                req.body,
                {new:true}
            );

        if (!expense) {
            return res.status(404).json({
                success: false,
                message: "Expense not found"
            });
        }

        res.status(200).json({
            success:true,
            expense
        });

    } catch (error) {

        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};
// DELETE EXPENSE
exports.deleteExpense = async(req,res)=>{

    try {

        const expense = await Expense.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!expense) {
            return res.status(404).json({
                success: false,
                message: "Expense not found"
            });
        }

        res.status(200).json({
            success:true,
            message:"Expense deleted"
        });

    } catch (error) {

        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};