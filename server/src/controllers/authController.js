const User = require("../models/User.model");

const generateToken =
require("../middleware/generateToken");



// REGISTER
exports.register = async(req,res)=>{

    try {

        const {
            username,
            email,
            fullname,
            password
        } = req.body;

        const existingUser = await User.findOne({
            $or:[
                {email},
                {username}
            ]
        });

        if(existingUser){

            return res.status(400).json({
                success:false,
                message:"User already exists"
            });
        }

        const user = await User.create({
            username,
            email,
            fullname,
            password
        });

        const token =
            generateToken(user._id);

        res.status(201).json({
            success:true,
            message:"Registration successful",
            token,
            user
        });

    } catch (error) {

        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};



// LOGIN
exports.login = async(req,res)=>{

    try {

        const {
            username,
            password
        } = req.body;

        const user =
            await User.findOne({username});

        if(!user){

            return res.status(400).json({
                success:false,
                message:"Invalid credentials"
            });
        }

        const isMatch =
            await user.comparePassword(password);

        if(!isMatch){

            return res.status(400).json({
                success:false,
                message:"Invalid credentials"
            });
        }
        const token =
            generateToken(user._id);

        res.status(200).json({
            success:true,
            token,
            user
        });
    } catch (error) {

        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};