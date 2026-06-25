import mongoose from "mongoose";
import dotenv from "dotenv";
import Car from "../models/Car.js";
import Booking from "../models/Booking.js";

dotenv.config();

await mongoose.connect(process.env.MONGODB_URI);

try {
  await Booking.deleteMany({});
  await Car.deleteMany({});

  console.log("Deleted all cars and all bookings.");
  process.exit(0);
} catch (error) {
  console.error("Reset failed:", error);
  process.exit(1);
}