const Product=require("../schema/productSchema.js");
const InternalServerError=require("../utils/internalServerError.js");
const BadRequestError=require("../utils/badRequest.js");
async function createProduct(productDetails){
    try{
        const response=await Product.create(productDetails)
        return response;
    }catch(error){
        if(error.name==='MongooseError'){
            console.log(error);
            throw new InternalServerError();
        }else if(error.name==='ValidationError'){
            const errorMessageList=Object.keys(error.errors).map(property=>{
                return error.errors[property].message
            })
            throw new BadRequestError(errorMessageList);
        }
        
    }

}
async function getProductById(productId){
    try{
        const response =await Product.findById(productId);
        return response;
    }catch(error){
        console.log(error);
        throw new InternalServerError();
    }
}
async function deleteProductById(productId){
    try{
        const response =await Product.findByIdAndDelete(productId);
        console.log(response)
        return response;
    }catch(error){
        console.log(error);
        throw new InternalServerError();
    }
}
module.exports={
    createProduct,
    getProductById,
    deleteProductById
}