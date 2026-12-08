const successRes = (statusCode , status , message , res , data=[] , token=null) => {
    return res.status(statusCode).json({
        status : status ,
        message : message,
        data : data,
        token : token
    })
}

export {successRes}