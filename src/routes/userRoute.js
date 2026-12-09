import express from "express"
import { deleteUser, login, readUser, signup, updateUser } from "../controllers/userController.js"
import { validateUser } from "../middleware/middleware.js"

const userRoute = express.Router()

userRoute.post("/signup" , signup)
userRoute.post("/login" , login)
userRoute.put("/update" , validateUser , updateUser)
userRoute.delete("/delete" , validateUser , deleteUser)
userRoute.get("/read" , validateUser , readUser)

export {userRoute}