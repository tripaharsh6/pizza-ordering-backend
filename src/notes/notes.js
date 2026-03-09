/*
🔥 PART 1 — Cloudinary + Multer + Mongoose ka flow samjho

Pizza / Product app me tum chahte ho:

User image upload kare (Postman / frontend se)

Image backend pe aaye

Image Cloudinary pe upload ho

Cloudinary ek image ka URL de

Tum us URL ko MongoDB me store karo

Diagram flow:
Frontend → Backend → Multer → Cloudinary → URL → MongoDB

🔥 PART 2 — Cloudinary config ka theory
cloudinary.config()

Ye function tumhare account ko connect karta hai backend ke saath.

Isme 3 key hote hain:

cloud_name (tumhara Cloudinary account ka naam)

api_key (Cloudinary token jaisa)

api_secret (password jaisa)

Backend ko Cloudinary se baat karne ke liye ye 3 parameter chahiye.

Yani ye database connection jaise hai par images ke liye.

🔥 PART 3 — Multer ka theory (IMPORTANT)
❗ Multer kya hota hai?

Multer ek Node.js middleware hai

Jo file uploads handle karta hai

Normal req.body se tum images / files nahi bhej sakte

Multer form-data ko accept karta hai

Multer ka kaam:

File receive karega

Us file ko temporary store karega

Fir Cloudinary me bhejega (storage engine ke through)

🔥 PART 4 — Multer-Storage-Cloudinary ka theory

Multer by default file ko local system me save karta hai.
Par tum chahte ho ke:

✔ file directly Cloudinary pe jaye
❌ system me save na ho

Iske liye hum use karte hain:

multer-storage-cloudinary


Ye storage engine batata hai:

File Cloudinary me save karo

Kaha save karo (folder)

Kaunse format allow hain

🔥 PART 5 — Tumhara Mongoose Product Schema ka explanation

Tumne ye schema banaya:

const produnctSchema=new mongoose.Schema({
    productName:{ ... },
    description:{ ... },
    productImage:{ type:String },
    price:{ ... },
    category:{ ... },
    inStock:{ ... }
}, { timestamps:true })

⭐ Important Point — productImage field

Ye field image ka Cloudinary URL store karegi
Iska datatype String rakhna zaroori hai kyunki hum URL store karte hain.

Example:

productImage: "https://res.cloudinary.com/abc/image/upload/xyz.jpg"

🔥 AB COMPLETE CODE + EXPLANATION (STEP-BY-STEP)
✅ Step 1 — Cloudinary config file

config/cloudinary.js

const cloudinary = require("cloudinary").v2;

// yeh tumhara cloudinary account connect karta hai backend se
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,     // tumhara account name
  api_key: process.env.CLOUD_API_KEY,     // authentication key
  api_secret: process.env.CLOUD_API_SECRET // secret password
});

module.exports = cloudinary;

✔ Explanation:

Yeh ek baar app me chal jata hai

Aur poore project me Cloudinary ka access mil jata hai

✅ Step 2 — Multer Storage (Cloudinary ke saath)

middleware/upload.js

const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

// yeh Multer ko bata raha hai ki file local me save mat kar
// balki cloudinary pe upload kar dena
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "pizza-app",        // folder name in cloudinary
    allowed_formats: ["jpg", "jpeg", "png"] // allowed image types
  }
});

// yeh multer ko bol raha hai ki above storage use karo
const upload = multer({ storage });

module.exports = upload;

✔ Explanation:

CloudinaryStorage Multer ko guide karta hai:

file Cloudinary pe upload karo

folder me save karo

specific image formats allow karo

upload.single("image") ke through route image receive karega

✅ Step 3 — Product Model

Tumhara model sahi hai.

But ek bug hai — tumne variable naam produnctSchema likha aur model me productSchema use kiya hai.

Correct version:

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
        minlength:[5,"Description must be atleast 5 characters"]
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
        default:true
    }
},{
    timestamps:true
})

const Product=mongoose.model('Product',productSchema);
module.exports=Product;

✅ Step 4 — Express Route (Image + Data Upload)

routes/product.js

const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const Product = require("../models/Product");

// yeh route image + product details ko accept karega
router.post("/create", upload.single("image"), async (req, res) => {
  try {

    // file successfully cloudinary pe upload ho gai ho to
    // req.file.path = cloudinary image URL
    const imageUrl = req.file ? req.file.path : null;

    const product = new Product({
      productName: req.body.productName,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      inStock: req.body.inStock,
      productImage: imageUrl   // cloudinary image URL
    });

    await product.save();

    res.json({
      message: "Product added successfully!",
      data: product
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

🔥 PART 6 — Route theory explanation
upload.single("image")

Ye Multer ka middleware hai

Server ko bolta hai:
“Client se ek file aayegi jiska naam image hoga”

req.file

Isme Cloudinary ke baad image ka info hota hai

Important field:
req.file.path → Cloudinary URL

req.body

Isme text fields (name, price etc.) aate hain

🔥 PART 7 — Postman me kaise test karna hai?

POST request → /product/create

Body → form-data

Keys:

productName (text)

description (text)

price (number)

category (text)

inStock (boolean)

image (file upload select karna)

Image ka key IDHAR SAME hona chahiye:

upload.single("image")

🔥 Final Result

✔ Image Cloudinary pe upload hogi
✔ Cloudinary URL MongoDB me save hoga
✔ Tumhare pizza app ke product me image easily show ho jayegi
*/