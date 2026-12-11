import express from "express";
import { createProduct, deleteProduct, getAllProduct, getSingleProduct, updateProduct } from "../controllers/productController.js";
import { adminAccess, validateUser } from "../middleware/middleware.js";

const productRoute = express.Router();

productRoute.post("/create" , validateUser , adminAccess , createProduct)
productRoute.get("/" , validateUser , adminAccess , getAllProduct )
productRoute.get("/get" , validateUser , adminAccess , getSingleProduct )
productRoute.put("/update" , validateUser , adminAccess , updateProduct )
productRoute.delete("delete" , validateUser , adminAccess , deleteProduct )

export {productRoute}