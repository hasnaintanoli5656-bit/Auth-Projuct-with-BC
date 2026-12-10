import express from "express"
import { resendOtp, verifyOtp , forgetPassword , updatePassword } from "../controllers/authController.js"

const authRoute = express.Router()

authRoute.post("/resend-otp" , resendOtp)
authRoute.post("/verify-otp" , verifyOtp)
authRoute.post("/forget-password" , forgetPassword)
authRoute.post("/update-password" , updatePassword)

export {authRoute}