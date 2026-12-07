import express from "express"
import { resendOtp, verifyOtp } from "../controllers/authController.js"

const authRoute = express.Router()

authRoute.post("/resend-otp" , resendOtp)
authRoute.post("/verify-otp" , verifyOtp)

export {authRoute}