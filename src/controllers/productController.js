import { successRes } from "../helper/response.js"
import Product from "../models/productModel.js"

const createProduct = async (req , res , next) => {
    try {
        const body = req.body
        if( !body || !body.name || !body.description || !body.price || !body.category || !body.stock ){
            throw new Error ("All Fields are Required!")
        }
        const product = new Product(body)
        await product.save();

        successRes(200 , "True" , "Product Created Successfully!" , res , body , null )
    } catch (error) {
        next(error.message)
    }
}

const getAllProduct = async (req , res , next) => {
    try {
        const allProduct = await Product.find()
        if(!allProduct){
            throw new Error ("Product Not Found!")
        }
        successRes(200 , "True" , "All Product retrive Successfully!" , res , allProduct , null )
    } catch (error) {
        next(error.message)
    }
}

const getSingleProduct = async (req , res , next) => {
    try {
        const body = req.params.id        
        const singleProduct = await Product.findById(body)
        if(!singleProduct){
            throw new Error ("Product Not Found!")
        }
        successRes(200 , "True" , "Single Product Data retrive Successfully!" , res , singleProduct , null )
    } catch (error) {
        next(error.message)
    }
}

const updateProduct = async (req , res , next) => {
    try {
        const body = req.body
        const updatedProduct = await Product.findByIdAndUpdate(req.params.id , body)
        if(!updatedProduct){
            throw new Error ("Product Not Found!")
        }
        successRes(200 , "True" , "Product Has Been Updated Successfully!" , res , updatedProduct , null )
    } catch (error) {
        next(error.message)
    }
}

const deleteProduct = async (req , res , next) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id )
        if(!deletedProduct){
            throw new Error ("Product Not Found!")
        }
        successRes(200 , "True" , "Product Has Been Deleted Successfully!" , res , [] , null )
    } catch (error) {
        next(error.message)
    }
}

export {createProduct , getAllProduct , getSingleProduct , updateProduct , deleteProduct}