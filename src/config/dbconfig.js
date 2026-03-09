const {db_url}=require("./serverconfig.js");
const mongoose=require("mongoose");
async function connectdb(){
    try{
        await mongoose.connect(db_url);
        console.log("connected to mongodb");
        
    }catch(error){
        console.log("unable to connect mongodb");
        console.log(error);
    }
}
module.exports={connectdb};