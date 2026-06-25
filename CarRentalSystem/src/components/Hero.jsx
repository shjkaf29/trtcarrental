import React, { useState } from "react";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import { motion } from "motion/react";

const Hero = () => {
  const [pickupLocation, setPickupLocation] = useState("");
  const [carType, setCarType] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [fuelType, setFuelType] = useState("");
  const [transmission, setTransmission] = useState("");
  const [seats, setSeats] = useState("");

  const { pickupDate, setPickupDate, returnDate, setReturnDate, navigate } =
    useAppContext();

  const cityList = [
    "Pabna",
    "Ishwardi",
    "Bera",
    "Rajshahi",
    "Natore",
    "Bogura",
    "Sirajganj",
    "Naogaon",
    "Joypurhat",
    "Chapai Nawabganj",
  ];

  const carTypes = [
    "Sedan",
    "Hatchback",
    "Station Wagon",
    "SUV",
    "MPV",
    "Microbus",
    "Pickup",
  ];

  const handleSearch = (e) => {
    e.preventDefault();

    const query = new URLSearchParams({
      pickupLocation,
      pickupDate,
      returnDate,
      carType,
      maxPrice,
      fuelType,
      transmission,
      seats,
    }).toString();

    navigate(`/cars?${query}`);
    scrollTo(0, 0);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen flex flex-col items-center justify-center gap-10 bg-gradient-to-b from-blue-50 to-white text-center px-4 py-16"
    >
      <div>
        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-6xl font-bold text-gray-900"
        >
          Find Reliable Cars Near You
        </motion.h1>

        <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
          Rent affordable local cars across Rajshahi Division including Pabna,
          Rajshahi, Natore, Bogura, and Sirajganj.
        </p>
      </div>

      <motion.form
        initial={{ scale: 0.95, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        onSubmit={handleSearch}
        className="w-full max-w-6xl bg-white shadow-xl rounded-2xl p-5 grid grid-cols-1 md:grid-cols-4 gap-4 text-left"
      >
        <div>
          <label className="text-sm font-medium text-gray-700">Location</label>
          <select
            required
            value={pickupLocation}
            onChange={(e) => setPickupLocation(e.target.value)}
            className="mt-2 w-full border border-borderColor rounded-lg px-3 py-3 outline-primary text-gray-600"
          >
            <option value="">Select city</option>
            {cityList.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Car Type</label>
          <select
            value={carType}
            onChange={(e) => setCarType(e.target.value)}
            className="mt-2 w-full border border-borderColor rounded-lg px-3 py-3 outline-primary text-gray-600"
          >
            <option value="">Any type</option>
            {carTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">
            Max Price / Day
          </label>
          <select
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="mt-2 w-full border border-borderColor rounded-lg px-3 py-3 outline-primary text-gray-600"
          >
            <option value="">Any Price</option>
            <option value="3000">Up to ৳3,000</option>
            <option value="4000">Up to ৳4,000</option>
            <option value="5000">Up to ৳5,000</option>
            <option value="7000">Up to ৳7,000</option>
            <option value="9000">Up to ৳9,000</option>
            <option value="12000">Up to ৳12,000</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Seats</label>
          <select
            value={seats}
            onChange={(e) => setSeats(e.target.value)}
            className="mt-2 w-full border border-borderColor rounded-lg px-3 py-3 outline-primary text-gray-600"
          >
            <option value="">Any Seats</option>
            <option value="4">4+ Seats</option>
            <option value="5">5+ Seats</option>
            <option value="7">7+ Seats</option>
            <option value="12">12+ Seats</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Fuel Type</label>
          <select
            value={fuelType}
            onChange={(e) => setFuelType(e.target.value)}
            className="mt-2 w-full border border-borderColor rounded-lg px-3 py-3 outline-primary text-gray-600"
          >
            <option value="">Any Fuel</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Hybrid">Hybrid</option>
            <option value="CNG">CNG</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">
            Transmission
          </label>
          <select
            value={transmission}
            onChange={(e) => setTransmission(e.target.value)}
            className="mt-2 w-full border border-borderColor rounded-lg px-3 py-3 outline-primary text-gray-600"
          >
            <option value="">Any Transmission</option>
            <option value="Automatic">Automatic</option>
            <option value="Manual">Manual</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">
            Pick-up Date
          </label>
          <input
            value={pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
            type="date"
            min={new Date().toISOString().split("T")[0]}
            className="mt-2 w-full border border-borderColor rounded-lg px-3 py-3 outline-primary text-gray-600"
            required
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">
            Return Date
          </label>
          <input
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            type="date"
            min={pickupDate || new Date().toISOString().split("T")[0]}
            className="mt-2 w-full border border-borderColor rounded-lg px-3 py-3 outline-primary text-gray-600"
            required
          />
        </div>

        <div className="md:col-span-4 flex justify-center mt-2">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            className="flex items-center justify-center gap-2 px-12 py-3 bg-primary hover:bg-primary-dull text-white rounded-full cursor-pointer"
          >
            <img src={assets.search_icon} alt="search" className="brightness-300" />
            Search Cars
          </motion.button>
        </div>
      </motion.form>

      <motion.img
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        src={assets.main_car}
        alt="car"
        className="max-h-72 object-contain"
      />
    </motion.div>
  );
};

export default Hero;