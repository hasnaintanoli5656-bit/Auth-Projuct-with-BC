import express from "express";
import dotenv from "dotenv";
import dns from "node:dns";
import cors from "cors";
import { errorMiddleware } from "./middleware/middleware.js";
import { userRoute } from "./routes/userRoute.js";
import { authRoute } from "./routes/authRoute.js";
import { productRoute } from "./routes/productRoute.js";
import { aiRoute } from "./routes/aiRoute.js";


dns.setServers(["8.8.8.8", "8.8.4.4"]);
dotenv.config();
const app = express();
app.use(express.json());
app.use(cors())

app.get("/" , (req , res ) => {
    res.send("Hello world")
})

// User Route
app.use("/api/user" , userRoute)
// Auth Route
app.use("/api/auth" , authRoute)
// Products
app.use("/api/product" , productRoute)
// ai chat
app.use("/api/ai", aiRoute);

// app.listen(process.env.PORT , () => {
//     console.log(`Server Is Listening From The Port ${process.env.PORT}`)
//     connectDB()
// })

// Error Middleware
app.use(errorMiddleware)
export default app 