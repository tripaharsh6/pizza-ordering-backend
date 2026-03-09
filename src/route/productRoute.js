const express=require("express");
const productRouter=express.Router();
const {addProduct,getProduct,deleteProduct}=require("../controller/productController.js");
const upload=require("../middleware/multermiddleware.js");
productRouter.post('/',upload.single('productImage'),addProduct);
productRouter.get('/:id',getProduct);
productRouter.delete('/:id',deleteProduct);

module.exports=productRouter;