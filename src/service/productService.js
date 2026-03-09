const cloudinary=require("../config/cloudinaryconfig.js");
const ProductRepository=require("../repository/productRepository.js");
const file=require("fs/promises");
const InternalServerError = require("../utils/internalServerError.js");
const NotFoundError = require("../utils/notFoundError.js");

async function createProduct(productDetails){
    console.log("service called");
   //1. we should check if the image is coming  to create the product,then we should first upload it on cloudinary
   //2. then we use the url from cloudinary and productDetails to add product to db
   const imagePath=productDetails.imagePath;
   if(imagePath){
    try{
        console.log("inside try and catch");
        console.log(imagePath)
        console.log(process.cwd());
        const cloudinaryResponse=await cloudinary.uploader.upload(imagePath);
        var productImage=cloudinaryResponse.secure_url;
        await file.unlink(process.cwd()+"/"+imagePath);
    }catch(error){
        console.log(error);
        throw new InternalServerError();

    }
   }
    console.log("successfully upload image on cloudinary");
    const product=await ProductRepository.createProduct({
        ...productDetails,
        productImage: productImage
    })
    return product;


}
async function getProductById(productId){
    const response=ProductRepository.getProductById(productId);
    if(!response){
        throw new NotFoundError('Product');
    }
    return response;
}

async function deleteProductById(productId){
    const response=ProductRepository.deleteProductById(productId);
    if(!response){
        throw new NotFoundError('Product');
    }
    return response;
}


module.exports={
    createProduct,
    getProductById,
    deleteProductById
}