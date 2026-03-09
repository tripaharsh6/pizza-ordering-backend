/*
ChatGPT said:

Bilkul bhai, main Cloudinary + Multer setup ka theory step-by-step, easy Hinglish me samjha deta hoon — tumko ekdum clear ho jayega ki ye code kaise kaam karta hai.

🔥 1. Cloudinary Setup Theory (cloudinary.js)
const cloudinary = require("cloudinary").v2;

👉 Yeh Cloudinary ka SDK import kar raha hai.

.v2 ka matlab version 2 API use karna (latest and recommended).

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET
});

Yeh kya karta hai?

Cloudinary ko batata hai ki:

Kaunse account me upload karna hai → cloud_name

API key / secret kya hai → authentication details

.env me rakhe hote hain → secure rehta hai, code me hardcode nahi karte

Cloudinary ko tumhare project se connect karne ke liye yeh config required hota hai.

module.exports = cloudinary;


Iska matlab:
👉 Is file ke bahar jitni jagah chaho Cloudinary ko use kar sakte ho.

🔥 2. Multer + Cloudinary Storage Theory

Multer Node.js ka file upload middleware hai.
Cloudinary storage ka matlab: file disk par nahi, direct Cloudinary par upload hogi.

const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("./cloudinary");

Yeh kya import kar raha hai?

multer → file receive karega

CloudinaryStorage → multer ko batayega ki file Cloudinary par save karni hai

cloudinary config → upar bana hua setup la raha hai

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "pizza-app",
    allowed_formats: ["jpg", "png", "jpeg"]
  }
});

Yeh kya karta hai?
⭐ cloudinary:

Bata raha hai ki kaunse Cloudinary account me upload karna hai.

⭐ params.folder:

Cloudinary me jo folder hoga, uska naam.
➡️ Jaise Google Drive me folder hota hai, waise hi Cloudinary me bhi hota hai.

Tumne bola:

folder: "pizza-app"


Matlab image Cloudinary me pizza-app folder ke andar store hogi.

⭐ allowed_formats:

Sirf ye hi file types allow honge:

jpg

png

jpeg

Isse security badhti hai.

const upload = multer({ storage: storage });

Yeh kya karta hai?

Multer ko bol raha hai:

“Bhai, jab file aaye to is storage system ko use karna (CloudinaryStorage).”

Ab multer jab bhi file lega, Cloudinary par upload karega — local folder me nahi.

module.exports = upload;


Isse hum upload middleware ko kisi bhi route me use kar sakte hain.

🔥 3. Express Route Theory
const upload = require("../config/multerCloudinary");


Yeh upload middleware route me la raha hai.

router.post("/upload-image", upload.single("image"), (req, res) => {

upload.single("image") ka matlab:

Client (frontend) se ek hi file aayegi.

File ka naam form-data me "image" hoga.

Agar tum Postman se bhejoge to:

Body → form-data

Key → image

Type → File

Tab ye middleware file Cloudinary me upload karega.

res.json({
  message: "Image uploaded successfully!",
  url: req.file.path
});

req.file.path kya hota hai?

Cloudinary jo final public URL deta hai

Yahi URL database me store hota hai

Yahi URL frontend image dikhane ke kaam aata hai

Example:

https://res.cloudinary.com/dasj9f3h3/image/upload/v1733981205/pizza-app/xyz.png

🎯 Total Workflow Summary

Client file bhejta hai (image)

Multer file ko capture karta hai

CloudinaryStorage bolta hai:

Yeh file Cloudinary ke folder me save karo

Cloudinary file upload kar deta hai

URL return karta hai

Tumhare route me req.file.path me URL aa jata hai

Tum us URL ko database me save kar sakte ho
*/