const mongoose=require("mongoose");
const productSchema=new mongoose.Schema({
    productName:{
        type:String,
        trim:true,
        required:[true,"Product Name is required"],
        minlength:[5,"Product Name must be atleast 5 characters"]

    },
    description:{
        type:String,
        trim:true,
        minlength:[5,"Product description must be atleast 5 characters"]
    },
    productImage:{
        type:String,
        trim:true
    },
    price:{
        type:Number,
        required:[true,"Product price is required"]
    },
    category:{
        type:String,
        enum:['veg','non-veg','drinks','sides'],
        default:'veg'
    },
    inStock:{
        type:Boolean,
        required:[true,"In stock status is required"],
        default:true
    }
},{
    timestamps:true
})

const Product=mongoose.model('Product',productSchema);
module.exports=Product;
