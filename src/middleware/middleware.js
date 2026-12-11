import jwt from "jsonwebtoken";
import User from "../models/model.js";

const errorMiddleware = (err, req, res, next) => {
  console.log(err);

  const statusCode = err.statusCode || 500;
  const message = err || err.message || "Bad Request!";

  return res.status(statusCode).json({
    status: "False",
    message: message,
  });
};

const validateUser = (req, res, next) => {
  try {
    const token =
      req.headers.authorization && req.headers.authorization.split(" ")[1];
    if (!token) {
      throw new Error("No Token Provided!");
    }
    const verifyToken = jwt.verify(token, process.env.JWT_SECRET_KEY);
    if(verifyToken){
        req.user = verifyToken
        next()
    }
  } catch (error) {
    next(error.message);
  }
};

const adminAccess = async (req , res , next) => {
  try {
    const userDetail = await User.findOne({email : req.user.email})
    // console.log("User Detail ===>" , userDetail)
    if(userDetail){
      if(userDetail.role != "admin"){
        throw new Error ("You have not Permission to Create Product")
      }else{
        next()
      }
    }
  } catch (error) {
    next(error.message)
  }
}

export { errorMiddleware, validateUser , adminAccess};
