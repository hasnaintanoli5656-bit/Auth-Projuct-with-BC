import mongoose from "mongoose";

let isConnected = false;

const connectDB = async () => {
    if (isConnected) {
      console.log("DB already connected");
      return;
    }
    try {
        await mongoose.connect(process.env.MONGO_URI);
        isConnected = true;
        console.log("Databse Connected!")
    } catch (error) {
        console.log(error.message);
    }
}

export default connectDB