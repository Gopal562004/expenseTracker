const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    expenseName:{
        type:String,
        required:true
    },

    amount:{
        type:Number,
        required:true
    },

    date:{
        type:Date,
        required:true
    },

    description:{
        type:String
    }
},
{timestamps:true}
);

module.exports = mongoose.model(
    "Expense",
    expenseSchema
);