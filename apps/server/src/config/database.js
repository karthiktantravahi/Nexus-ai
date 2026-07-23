import mongoose from "mongoose";
import env from "./env.js";

const connectDatabase = async () => {
  try {
    console.log("Mongo URI:", env.mongoUri);

    await mongoose.connect(env.mongoUri);

    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ Database Connection Failed");
    console.error(error.message);
    process.exit(1);
  }
};

export default connectDatabase;
