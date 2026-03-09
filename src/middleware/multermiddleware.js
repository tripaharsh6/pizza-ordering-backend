const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinaryconfig.js");
const path=require('path');
/*
Yeh kya import kar raha hai?

multer → file receive karega

CloudinaryStorage → multer ko batayega ki file Cloudinary par save karni hai

cloudinary config → upar bana hua setup la raha hai
*/

// const storage = new CloudinaryStorage({
//   cloudinary: cloudinary,
//   params: {
//     folder: "classkey",
//     allowed_formats: ["jpg", "png", "jpeg"]
//   }
// });
// const upload=multer({des:'uploads/'})
const storage=multer.diskStorage({
  destination:(req,file,next)=>{
  next(null,'uploads/')
},
filename:(req,file,next)=>{
  console.log(file);
   const uniqueName =
      Date.now() +
      "-" +
      path.basename(file.originalname, path.extname(file.originalname)) +
      path.extname(file.originalname);

    next(null, uniqueName);
}
})
const upload=multer({storage:storage});
module.exports=upload;


/*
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


*/

// DISK STORAGE CONFIGURATION local m kese save karna file ko
/*
🔥 Tumhara code:
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, next) => {
    next(null, "uploads/"); // make sure this folder exists
  },
  filename: (req, file, next) => {
    console.log(file); // for debugging
    next(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ storage: storage });

module.exports = upload;

1️⃣ multer.diskStorage({...})

multer.diskStorage ek function hai jo custom storage engine banata hai.

Ye do callbacks accept karta hai:

destination → file ko kaunse folder me save karna hai

filename → file ka name kya hoga

Ye callbacks asynchronous style me likhe gaye hain.

2️⃣ destination callback
destination: (req, file, next) => {
  next(null, "uploads/");
}


Arguments: (req, file, next)

req → Express request object

file → Multer file object

properties: originalname, mimetype, size, etc.

next → callback function to tell Multer where to save file

Call kaisa ho raha hai:

Tum next(null, "uploads/") call karte ho

Pehla argument error ke liye hota hai → agar null, matlab koi error nahi

Dusra argument destination path → folder jahan save karna hai

Flow:

Multer file receive karta hai

destination call hota hai

Multer folder path decide karta hai aur next callback filename ko call karta hai

3️⃣ filename callback
filename: (req, file, next) => {
  console.log(file); // debug info
  next(null, `${Date.now()}-${file.originalname}`);
}


Arguments same: (req, file, next)

file.originalname → client ne jo file bheji, uska original name

Tum next(null, <filename>) call karte ho

Pehla arg → error (null = no error)

Dusra arg → final filename jo server me save hoga

Flow:

Multer folder decide karta hai (destination)

Multer filename callback call karta hai

Jo value next(null, ...) me return hoti hai → vo actual file name hoti hai

File uploads/ folder me save ho jati hai

4️⃣ upload middleware
const upload = multer({ storage: storage });


upload ek middleware ban gaya jo Express route me use hota hai

Example:

router.post("/photo", upload.single("image"), (req, res) => {
  res.json({ file: req.file });
});


Flow in Express:

Client POST request bhejta hai form-data me file ke saath

Express route me upload.single("image") call hota hai

Multer file ko process karta hai:

destination callback call → folder decide

filename callback call → name decide

File server ke disk me save ho jati hai

req.file object route handler me available hota hai

Tum response me req.file ya req.file.path return kar sakte ho

5️⃣ req.file object ka structure

Example:

{
  "fieldname": "image",
  "originalname": "mypic.jpg",
  "encoding": "7bit",
  "mimetype": "image/jpeg",
  "destination": "uploads/",
  "filename": "1702338472345-mypic.jpg",
  "path": "uploads/1702338472345-mypic.jpg",
  "size": 102400
}


Tum req.file.path use karke file location le sakte ho

req.file.filename → actual server filename

✅ Summary: Callbacks Flow

Client request → Express route

Multer middleware → file handle karna

destination callback → folder decide

filename callback → file name decide

File save → disk me upload

req.file populated → next route handler me available

Callbacks asynchronous hai, isliye next(null, value) call karke Multer ko batana padta hai ke process complete ho gaya

Agar error ho → next(err)
*/