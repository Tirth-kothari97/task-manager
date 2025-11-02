import mongoose from "mongoose";

const connectDB = async () => {
  try {

    await mongoose.connect("mongodb://localhost:27017/task-backend");
    console.log("Connected");

  } 
  
  catch (error) {
    console.error("Failed:",err);
  
  }
};

export default connectDB;
