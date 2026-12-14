import express from "express";
import { generateProductText } from "../controllers/aiController.js";
import { adminAccess, validateUser } from "../middleware/middleware.js";

const aiRoute = express.Router();
aiRoute.post("/product-description", validateUser, adminAccess, generateProductText);

export { aiRoute };