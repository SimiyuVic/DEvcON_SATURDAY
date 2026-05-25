import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

//signup controller
export const signUpUser = async(req, res)=>{
    try
    {
        const { userName, userEmail, userPassword, userRole } = req.body;
        //form validation
        if(!userName || !userEmail || !userPassword)
        {
            return res.status(400).json({
                success: false,
                message: "All fields Required!"
            });
        }

        //check for existing user
        const existingUser = await User.findOne({$or: [{userName}, {userEmail}]});
        if(existingUser)
        {
            return res.status(409).json({
                success: false,
                message: "Usename or Email exist!"
            });
        }

        //hash the password
        const hashedPassword = await bcrypt.hash(userPassword, 10);

        //save user data
        const newUser = new User({
            userName,
            userEmail,
            userPassword: hashedPassword,
            userRole
        });

        await newUser.save();

        res.status(201).json({
            success: true,
            message: `user with username ${userName} created`
        });
    }
    catch(error)
    {
        return res.status(500).json({
            success: false,
            message: "Something went wrong, while registering!"
        });
    }
}

//login controller
export const loginUser = async(req, res)=>{
    try
    {
        const { userEmail, userPassword} = req.body;
        //form validate
        if(!userEmail || !userPassword)
        {
            return res.status(400).json({
                success: false,
                message: "All fields Required!"
            });
        }

        //fetch user data
        const user = await User.findOne({userEmail}).select("+userPassword");
        if(!user)
        {
            return res.status(401).json({
                success: false,
                message: "Invalid Credentials!"
            });
        }

        const isMatch = await bcrypt.compare(userPassword, user.userPassword);

        if(!isMatch)
        {
            return res.status(409).json({
                success: false,
                message: "Invalid Credentials!"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                userRole: user.userRole
            },
            process.env.JWT_SECRET,
            {
            expiresIn: "2d"
            }
        )
        res.status(200).json({
            tokenzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz
        })

            res.status(200).json({
                    success: true,
                    message: `Welcome back  ${userEmail}`
            });


    }
    catch(error) 
    {
        return res.status(500).json({
            success: false,
            message: "Something went wrong, while Logging in!"
        });
    }
}