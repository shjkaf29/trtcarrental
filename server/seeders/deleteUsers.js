import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User.js";

dotenv.config();

await mongoose.connect(process.env.MONGODB_URI);

try {
  // Delete all users except demo owner
  const result = await User.deleteMany({
    email: { $ne: "owner@trt.com" },
  });

  console.log(`✅ Deleted ${result.deletedCount} users`);
  process.exit(0);
} catch (error) {
  console.error("❌ Delete failed:", error);
  process.exit(1);
}