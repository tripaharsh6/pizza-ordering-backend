const {createProduct,getProductById,deleteProductById}=require("../service/productService.js");
const AppError = require("../utils/appError.js");
// const upload=require("./middleware/multermiddleware.js");
// const cloudinary=require("./config/cloudinaryconfig.js");
// const file=require("fs");
async function addProduct(req,res){
    // const result=await cloudinary.uploader.upload(req.file.path);
    // console.log(result)
    // file.unlinkSync(req.file.path);
    // return res.json({
    //     message:"ok",
    //     path:req.file.path,
    //     file:req.file
    // })
    // try {
    //     const result = await cloudinary.uploader.upload(req.file.path);
    //     file.unlinkSync(req.file.path);
    //     return res.json({ message: "ok", cloudinary_url: result.secure_url, public_id: result.public_id });
    // } catch (err) {
    //     console.error(err);
    //     return res.status(500).json({ message: "Upload failed", error: err.message });
    // }
    console.log("controller called");
    try{
        const product =await createProduct({
        productName: req.body.productName,
        description: req.body.description,
        price: req.body.price,
        // category: req.body.category,
        // inStock: req.bosy.inStock,
        imagePath: req.file.path
    })
        return res.status(201).json({
            success:true,
            message: "successfully created the product",
            data:product,
            error:{}
        })

    }catch(error){
        if(error instanceof AppError){
            return res.status(error.statusCode).json({
            success:false,
            message: error.message,
            data:{},
            error:error
        })
        }
        console.log(error);
        return res.status(500).json({
            success:false,
            message: 'Something went wrong',
            data:{},
            error:error
        })
    }
}
async function getProduct(req,res){
    try{
        const response=await getProductById(req.params.id);
        return res.status(200).json({
            success:true,
            message: "successfully fetched the product",
            data:response,
            error:{}

        })
    }catch(error){
        if(error instanceof AppError){
            return res.status(error.statusCode).json({
            success:false,
            message: error.message,
            data:{},
            error:error
        })
        }
        console.log(error);
        return res.status(500).json({
            success:false,
            message: 'Something went wrong',
            data:{},
            error:error
        })
    }

}
async function deleteProduct(req,res){
    try{
        const response=await deleteProductById(req.params.id);
        return res.status(200).json({
            success:true,
            message: "successfully deleted the product",
            data:response,
            error:{}

        })
    }catch(error){
        if(error instanceof AppError){
            return res.status(error.statusCode).json({
            success:false,
            message: error.message,
            data:{},
            error:error
        })
        }
        console.log(error);
        return res.status(500).json({
            success:false,
            message: 'Something went wrong',
            data:{},
            error:error
        })
    }

}
module.exports={
    addProduct,
    getProduct,
    deleteProduct
}