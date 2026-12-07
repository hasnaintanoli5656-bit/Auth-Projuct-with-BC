import express from "express"
import { signup } from "../controllers/userController.js"

const userRoute = express.Router()

userRoute.post("/signup" , signup)

export {userRoute}