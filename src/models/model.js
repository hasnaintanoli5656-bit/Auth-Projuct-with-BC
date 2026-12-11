import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username : {
        type : String,
        unique : true,
        minlength : [3 , "Username must be 3 Character"],
        required : true
    },
    email : {
        type : String,
        required : true,
        unique : [true , "This Email Is Exist "]
    },
    password : {
        type : String,
        required : true
    },
    otp : String ,
    otpExpire : Date,
    isEmailVerified : {
        type : Boolean,
        default : false
    },
    forgetPassword : {
        type : String
    },
    role : String
})

const User = mongoose.model("users" , userSchema)

export default User