import { successRes } from "../helper/response.js";
import { v4 as uuidv4 } from 'uuid';
import User from "../models/model.js";
import bcrypt from "bcryptjs";
import { sendEmailOTP } from "../service/sendEmail.js";

const resendOtp = async (req,res,next) => {
    try {
        const body = req.body;
        if(!body.email){
            throw new Error ("Email Is Required!")
        }
        const user = await User.findOne({email : body.email})
        if(!user){
            throw new Error ("User Not Found!")
        }
        user.otp = null
        user.otpExpire = null
        const otp = uuidv4().slice(0,6)
        const expireOtp = Date.now() + 300000
        user.otp = otp
        user.otpExpire = expireOtp
        const returnSendEmailOtp = await sendEmailOTP(body.email , otp)
        await user.save()
        return successRes(200, "True", `OTP Resend To ${returnSendEmailOtp}`, res);
        
    } catch (error) {
        next(error.message)
    }
}

const verifyOtp = async (req,res,next) => {
    try {
        const body = req.body;
        if(!body.otp || !body.email){
            throw new Error ("OTP and Email Is Required!")
        }
        const user = await User.findOne({email : body.email})
        if(!user){
            throw new Error ("OTP Not Found!")
        }
        if(user.otpExpire < Date.now()){
            throw new Error("OTP HAS BEEN EXPIRED!");
        }
        if(user.otp != body.otp){
            throw new Error("Invalid OTP");
        }else{
           user.otp = null
           user.otpExpire = null 
           user.isEmailVerified = true
        }
        await user.save()
        return successRes(200, "True", "Email Has Been Verified!", res);
        
    } catch (error) {
        next(error.message)
    }
}

const forgetPassword = async (req , res , next) => {
    try {
        const {email} = req.body
        const forgetPass = uuidv4().slice(0,6)
        if(!email){
            throw new Error ("Email Is Required!")
        }
        let user ; 
        if(email){
            user = await User.findOne({email})
        }
        const sendPassword = await sendEmailOTP(email , forgetPass , "forgot-password")
        user.forgetPassword = forgetPass
        await user.save();
        successRes(200 , "True" , "Password Send To The Email" , res)
    } catch (error) {
        next(error.message)
    }
}

const updatePassword = async (req , res , next) => {
    try {
       const {email , password , newPassword , confirmpassword} = req.body
       let user;
       if(!email || !password || !newPassword || !confirmpassword ){
        throw new Error ("All Fields Are Required")
       }
       if(email){
        user = await User.findOne({email})
       }

       if(password != user.forgetPassword){
        throw new Error("Incorrect Password!")
       }
       if(newPassword != confirmpassword){
        throw new Error ("New and Confirm Password are not Equal")
       }else{
        const hashPassword = await bcrypt.hash(confirmpassword, 10);
        user.password = hashPassword
        user.forgetPassword = null
        await user.save()
       }
       successRes(200 , "True" , "User Updated Successfully!" , res)
    } catch (error) {
        next(error.message)
    }
}

export {resendOtp , verifyOtp , forgetPassword , updatePassword}