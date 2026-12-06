import express from "express";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.get("/" , (req , res) => {
    res.send("Hello World!")
})

app.listen(process.env.PORT , () => {
    console.log(`Server Is Listening From The Port ${process.env.PORT}`)
})