import dotenv from "dotenv";
dotenv.config();

import {  app } from "./src/index.js";
import { connectDb } from "./src/db/connectDB.js";

// connect database
await connectDb();

// export express app
export default app;
