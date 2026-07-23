import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

console.log("Node:", process.version);
console.log("URI exists:", !!process.env.MONGODB_URI);

try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("✅ Connected!");
} catch (err) {
  console.error(err);
}
