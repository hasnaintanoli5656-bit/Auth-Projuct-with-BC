const successRes = (statusCode , status , message , res , data=[]) => {
    return res.status(statusCode).json({
        status : status ,
        message : message,
        data : data
    })
}

export {successRes}