const dotenv=require("dotenv");
const path=require("path");
//dotenv.config({path:path.resolve(__dirname,'../../.env')}); 
dotenv.config();
module.exports={
    PORT:process.env.PORT,
    db_url:process.env.db_url,
    cloudinary_secret:process.env.cloudinary_secret,
    cloudinary_key:process.env.cloudinary_key,
    cloudinary_name:process.env.cloudinary_name
}
// console.log(process.env.db_url);
// console.log(process.env.PORT);