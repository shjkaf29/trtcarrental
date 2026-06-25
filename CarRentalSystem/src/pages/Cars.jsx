import React, { useEffect, useState } from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import CarCard from "../components/CarCard";
import { useSearchParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { motion } from "motion/react";

const Cars = () => {
  const [searchParams] = useSearchParams();

  const pickupLocation = searchParams.get("pickupLocation") || "";
  const carType = searchParams.get("carType") || "";
  const maxPrice = searchParams.get("maxPrice") || "";
  const fuelType = searchParams.get("fuelType") || "";
  const transmission = searchParams.get("transmission") || "";
  const seats = searchParams.get("seats") || "";
  const search = searchParams.get("search") || "";

  const { cars } = useAppContext();

  const [input, setInput] = useState(search);
  const [filteredCars, setFilteredCars] = useState([]);

  const applyFilter = () => {
    let filtered = [...(cars || [])];

    if (pickupLocation) {
      filtered = filtered.filter(
        (car) =>
          car.location?.toLowerCase() === pickupLocation.toLowerCase()
      );
    }

    if (carType) {
      filtered = filtered.filter(
        (car) => car.category?.toLowerCase() === carType.toLowerCase()
      );
    }

    if (maxPrice) {
      filtered = filtered.filter(
        (car) => Number(car.pricePerDay) <= Number(maxPrice)
      );
    }

    if (fuelType) {
      filtered = filtered.filter(
        (car) => car.fuel_type?.toLowerCase() === fuelType.toLowerCase()
      );
    }

    if (transmission) {
      filtered = filtered.filter(
        (car) =>
          car.transmission?.toLowerCase() === transmission.toLowerCase()
      );
    }

    if (seats) {
      filtered = filtered.filter(
        (car) => Number(car.seating_capacity) >= Number(seats)
      );
    }

    if (input.trim()) {
      const searchText = input.toLowerCase();

      filtered = filtered.filter((car) =>
        [
          car.brand,
          car.model,
          car.category,
          car.location,
          car.transmission,
          car.fuel_type,
          car.pricePerDay?.toString(),
          car.seating_capacity?.toString(),
          car.year?.toString(),
          car.description,
        ]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(searchText))
      );
    }

    setFilteredCars(filtered);
  };

  useEffect(() => {
    setInput(search);
  }, [search]);

  useEffect(() => {
    applyFilter();
  }, [
    input,
    search,
    cars,
    pickupLocation,
    carType,
    maxPrice,
    fuelType,
    transmission,
    seats,
  ]);

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col items-center py-20 bg-light max-md:px-4"
      >
        <Title
          title="Available Cars"
          subTitle="Browse local rental cars by city, price, type, seats, fuel and transmission"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex items-center bg-white px-4 mt-6 max-w-140 w-full h-12 rounded-full shadow"
        >
          <img src={assets.search_icon} alt="" className="w-4.5 h-4.5 mr-2" />

          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type="text"
            placeholder="Search Nissan, Axio, Noah, Pabna, CNG..."
            className="w-full h-full outline-none text-gray-500"
          />

          <img src={assets.filter_icon} alt="" className="w-4.5 h-4.5 ml-2" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="px-6 md:px-16 lg:px-24 xl:px-32 mt-10"
      >
        <p className="text-gray-500 xl:px-20 max-w-7xl mx-auto">
          Showing {filteredCars.length} Cars
        </p>

        {filteredCars.length === 0 && (
          <p className="text-center text-gray-500 mt-10">
            No cars found. Try searching Axio, Nissan, Noah, Pabna, CNG, SUV or
            change filters.
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 xl:px-20 max-w-7xl mx-auto">
          {filteredCars.map((car, index) => (
            <motion.div
              key={car._id || index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * index, duration: 0.3 }}
            >
              <CarCard car={car} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Cars;