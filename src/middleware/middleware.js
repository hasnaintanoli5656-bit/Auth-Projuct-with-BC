const errorMiddleware = (err , req , res , next) => {
    console.log(err);

    const statusCode = err.statusCode || 500
    const message = err || err.message || "Bad Request!"

    return res.status(statusCode).json({
        status : "False",
        message : message
    })
}

export {errorMiddleware}