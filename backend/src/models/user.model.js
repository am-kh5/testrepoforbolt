import mongoose from "mongoose";
const userSchema = mongoose.Schema(
    {
        email :{
            type : String,
            required : true,
            unique : true
        },
        fullName :{
            type : String,
            required : true 
        },
        password : {
            type : String,
            required : true ,
            minlength : 6
        },
        profilePicture : {
            type : String,
            default : ""
        },
        address : {
            type : String,
            default : ""
        },
        location : {
            type : String,
            default : ""
        },
        googleId : {
            type : String,
            unique : true ,
            sparse: true
        },
        accountType: {
            type: String,
            enum: ['user', 'admin'], 
            default: 'user'
        },

    },
    {
        timestamps: true
    }



);
const User = mongoose.model("User", userSchema);
export default User;