const AppError=require("./appError.js");

class NotFoundError extends AppError{
    constructor(resources){
        super(`not able to find the resources ${resources}`,404);

    }
}
module.exports=NotFoundError;