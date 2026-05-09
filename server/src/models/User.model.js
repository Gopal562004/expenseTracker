const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
{
    username:{
        type:String,
        required:true,
        unique:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    fullname:{
        type:String,
        required:true
    },

    password:{
        type:String,
        required:true
    }
},
{timestamps:true}
);



// HASH PASSWORD
userSchema.pre("save", async function(){

    // important
    if(!this.isModified("password")){
        return;
    }

    try {

        const salt = await bcrypt.genSalt(10);

        this.password = await bcrypt.hash(
            this.password,
            salt
        );

    } catch (error) {

        throw error;
    }
});



// COMPARE PASSWORD
userSchema.methods.comparePassword =
async function(enteredPassword){

    return await bcrypt.compare(
        enteredPassword,
        this.password
    );
};

module.exports = mongoose.model(
    "User",
    userSchema
);