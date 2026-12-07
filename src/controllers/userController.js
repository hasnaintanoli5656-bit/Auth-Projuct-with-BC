import { successRes } from "../helper/response.js";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from 'uuid';
import User from "../models/model.js";
import { sendEmailOTP } from "../service/sendEmail.js";


const signup = async (req, res , next) => {
  try {
    const body = req.body;
    const query = {
        $or : [ {email : body.email} , {username : body.username}]
    }
    if(!body.email || !body.password || !body.username ){
        throw new Error("all fileds are required")
    }
    const isExist = await User.findOne(query)
    if(isExist){
        throw new Error ("User Already Exist Try Another Email | Username")
    }
    const hashPassword = await bcrypt.hash(body.password, 10);
    const otp = uuidv4().slice(0,6)
    const expireOtp = Date.now() + 60000
    const user = new User(body);
    user.password = hashPassword;
    user.otp = otp;
    user.otpExpire = expireOtp;
    await user.save();
    const returnSendEmailOtp = await sendEmailOTP(body.email , otp)
    return successRes(200, "True", `User Signup Successfully! and ${returnSendEmailOtp}`, res);
  } catch (error) {
    next(error.message)
  }
};

export {signup}