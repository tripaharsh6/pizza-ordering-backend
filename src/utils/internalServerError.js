const AppError=require("./appError.js");

class InternalServerError extends AppError{
    constructor(){
        super(`it's not you it's our sever where something went wrong`,500);

    }
}
module.exports=InternalServerError;