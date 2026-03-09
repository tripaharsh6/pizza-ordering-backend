const express = require("express");
const app=express();
const p=require("./config/serverconfig.js");
const {connectdb}=require("./config/dbconfig.js");
const productRouter=require("./route/productRoute.js");
app.use('/products',productRouter);
app.listen(p.PORT,async ()=>{
    console.log(`Server started at port ${p.PORT}...`);
    await connectdb(p.db_url);
})
// single reponsible functionality