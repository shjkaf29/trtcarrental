import mongoose from "mongoose";
import dotenv from "dotenv";
import Car from "../models/Car.js";
import User from "../models/User.js";

dotenv.config();

await mongoose.connect(process.env.MONGODB_URI);

// change this to the real owner email
const OWNER_EMAIL = "shakaif@graduate.utm.my";

const owner = await User.findOne({ email: OWNER_EMAIL });

if (!owner) {
  console.log("❌ User not found with email:", OWNER_EMAIL);
  process.exit(1);
}

if (owner.role !== "owner") {
  owner.role = "owner";
  await owner.save();
}

const image =
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200";

const cars = [
  ["Toyota", "Axio", "Sedan", "Pabna", 4200, 5, "Automatic", "Petrol"],
  ["Toyota", "Premio", "Sedan", "Pabna", 5200, 5, "Automatic", "Petrol"],
  ["Toyota", "Allion", "Sedan", "Pabna", 4800, 5, "Automatic", "Petrol"],
  ["Toyota", "Corolla", "Sedan", "Ishwardi", 3800, 5, "Manual", "CNG"],
  ["Toyota", "Probox", "Station Wagon", "Bera", 3500, 5, "Automatic", "CNG"],

  ["Honda", "Grace", "Sedan", "Sirajganj", 4500, 5, "Automatic", "Hybrid"],
  ["Toyota", "Aqua", "Hatchback", "Sirajganj", 3600, 5, "Automatic", "Hybrid"],
  ["Toyota", "Fielder", "Station Wagon", "Sirajganj", 4200, 5, "Automatic", "Petrol"],
  ["Nissan", "X-Trail", "SUV", "Sirajganj", 6500, 5, "Automatic", "Petrol"],
  ["Toyota", "Hiace", "Microbus", "Sirajganj", 8300, 12, "Manual", "Diesel"],

  ["Toyota", "Noah", "MPV", "Bogura", 7000, 7, "Automatic", "Petrol"],
  ["Toyota", "Hiace", "Microbus", "Bogura", 8500, 12, "Manual", "Diesel"],
  ["Nissan", "Caravan", "Microbus", "Bogura", 8000, 12, "Manual", "Diesel"],
  ["Mitsubishi", "Xpander", "MPV", "Bogura", 6000, 7, "Automatic", "Petrol"],
  ["Toyota", "Axio", "Sedan", "Bogura", 4100, 5, "Automatic", "Petrol"],

  ["Toyota", "Harrier", "SUV", "Rajshahi", 7500, 5, "Automatic", "Hybrid"],
  ["Honda", "Vezel", "SUV", "Rajshahi", 6200, 5, "Automatic", "Hybrid"],
  ["Toyota", "Sienta", "MPV", "Rajshahi", 5600, 7, "Automatic", "Hybrid"],
  ["Hyundai", "Tucson", "SUV", "Rajshahi", 6800, 5, "Automatic", "Petrol"],
  ["Toyota", "Premio", "Sedan", "Rajshahi", 5200, 5, "Automatic", "Petrol"],

  ["Toyota", "Axio", "Sedan", "Natore", 4000, 5, "Automatic", "Petrol"],
  ["Suzuki", "Wagon R", "Hatchback", "Natore", 3000, 4, "Automatic", "Petrol"],
  ["Toyota", "Noah", "MPV", "Natore", 6800, 7, "Automatic", "Petrol"],
  ["Toyota", "Corolla", "Sedan", "Naogaon", 3700, 5, "Manual", "CNG"],
  ["Toyota", "Probox", "Station Wagon", "Joypurhat", 3500, 5, "Automatic", "CNG"],
];

const formattedCars = cars.map((car) => ({
  owner: owner._id,
  brand: car[0],
  model: car[1],
  category: car[2],
  location: car[3],
  pricePerDay: car[4],
  seating_capacity: car[5],
  transmission: car[6],
  fuel_type: car[7],
  isAvailable: true,
  year: 2021,
  image,
  description: `${car[0]} ${car[1]} available for rent in ${car[3]}. Clean, comfortable, and suitable for local trips, family travel, and daily rental.`,
}));

try {
  await Car.insertMany(formattedCars);

  console.log(`✅ Added ${formattedCars.length} cars for ${owner.email}`);
  process.exit(0);
} catch (error) {
  console.error("❌ Failed:", error);
  process.exit(1);
}