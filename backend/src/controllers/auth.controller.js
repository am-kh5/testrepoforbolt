import { genrateToken } from "../lib/utils.js";
import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import cloudinary from "../lib/cloudinary.js"; 
export const signup =async (req, res)=> {
    
    const { fullName, email, password} = req.body; 
    if (!fullName || !email || !password) {
        return res.status(400).json({ message: "Please fill all fields" });}
    try {
    //password hashiing and user creation logic here 
    if (password.length < 6 ) {
        return res.status(400).json({ message: "Password must be at least 6 characters long" });
    }
    const user = await User.findOne({email})
    if (user) {
        return res.status(400).json({ message: "User already exists" });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newuser = new User ({
        fullName: fullName,
        email: email,
        password: hashedPassword
    })
    if (newuser)
    {
      //jwt toke generation logic here 
        genrateToken(newuser._id, res);
        await newuser.save();
        res.status(201).json({
            _id: newuser._id,
            fullName: newuser.fullName,
            email: newuser.email,
            profilePicture: newuser.profilePicture,
            accountType: newuser.accountType
        });

    }
    else {
        return res.status(500).json({ message: "Error creating user" });
    }
} catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
}
}

export const login =async (req,res) => {
    const {email,password}=req.body
    if (!email || !password) {
        return res.status(400).json({message:"Please fill all fields"})}
    try {
        const user = await User.findOne({email})
        if(!user){
            res.status(400).json({message:"invalid credentials"})
        } 
        const isPasswordCorrect=await bcrypt.compare(password,user.password);
        if (!isPasswordCorrect){
            res.status(400).json({message:"invalid credentials"});
        }
        genrateToken(user._id,res);
        res.status(201).json({
                _id:user._id,
                fullName:user.fullName,
                email:user.email,
                profilePic:user.profilePic,


            })
    } catch (error) {
        console.log("error",error.message)
        res.status(500).json({message:"Internal server error "})
    }
};

export const logout =(req,res) => {
    try {
        res.cookie("jwt","",{maxAge:0});
        res.status(201).json({message:"logged out successfully "})
    } catch (error) {
        console.log("error in log out xontroller " ,error.message)
    }
};
export const updateProfile = async (req, res) => {
    try {
        const { fullName, email, profilePicture } = req.body;
        const userId = req.user._id;
        if (!profilePicture ) {
            return res.status(400).json({ message: "Profile picture required " });
        }
        const uploadResponse = await cloudinary.uploader.upload(profilePicture)
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            {
                fullName,
                email,
                profilePicture: uploadResponse.secure_url
            },
            { new: true }
        ).select("-password");
        res.status(200).json({
            _id: updatedUser._id,
            fullName: updatedUser.fullName,
            email: updatedUser.email,
            profilePicture: updatedUser.profilePicture,
            accountType: updatedUser.accountType
        });
    } catch (error) {
        console.log("error in update profile controller", error.message);
        res.status(500).json({ message: "Internal server error" });
        
    }
};
export const checkAuth = (req, res) => {
    try {
        const user = req.user;
        if (!user) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        res.status(200).json({
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            profilePicture: user.profilePicture,
            accountType: user.accountType
        });
    } catch (error) {
        console.log("error in check auth controller", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
}
