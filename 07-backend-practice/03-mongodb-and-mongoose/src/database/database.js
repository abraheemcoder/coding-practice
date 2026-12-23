import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Database is connected");
  } catch (error) {
    console.error(error.message);
  }
};

export default connectDB;
  