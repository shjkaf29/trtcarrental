import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DatePicker from "react-datepicker";
import { assets } from "../assets/assets";
import Loader from "../components/Loader";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import { motion } from "motion/react";

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    cars,
    axios,
    user,
    setShowLogin,
    pickupDate,
    setPickupDate,
    returnDate,
    setReturnDate,
  } = useAppContext();

  const [car, setCar] = useState(null);
  const [blockedDates, setBlockedDates] = useState([]);

  const currency = import.meta.env.VITE_CURRENCY || "৳";

  const formatDate = (date) => {
    return date.toISOString().split("T")[0];
  };

  const getDatesBetween = (startDate, endDate) => {
    const dates = [];
    const current = new Date(startDate);
    const end = new Date(endDate);

    current.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);

    while (current <= end) {
      dates.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }

    return dates;
  };

  const isDateBlocked = (date) => {
    return blockedDates.some(
      (blockedDate) =>
        blockedDate.toDateString() === date.toDateString()
    );
  };

  const isRangeBlocked = (start, end) => {
    const dates = getDatesBetween(start, end);
    return dates.some((date) => isDateBlocked(date));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.error("Please login first");
      setShowLogin(true);
      return;
    }

    if (!car?._id) {
      toast.error("Invalid car selected");
      return;
    }

    if (!pickupDate || !returnDate) {
      toast.error("Please select pickup and return date");
      return;
    }

    if (new Date(returnDate) <= new Date(pickupDate)) {
      toast.error("Return date must be after pickup date");
      return;
    }

    if (isRangeBlocked(pickupDate, returnDate)) {
      toast.error("Selected dates include booked/sold out dates");
      return;
    }

    try {
      const { data } = await axios.post("/api/bookings/create", {
        car: car._id,
        pickupDate,
        returnDate,
      });

      if (data.success) {
        toast.success(data.message);
        navigate("/my-bookings");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    const selectedCar = cars?.find((item) => item._id === id);
    setCar(selectedCar || null);
  }, [cars, id]);

  useEffect(() => {
    const fetchBookedDates = async () => {
      try {
        const { data } = await axios.get(`/api/bookings/booked-dates/${id}`);

        if (data.success) {
          let dates = [];

          data.bookings.forEach((booking) => {
            const rangeDates = getDatesBetween(
              booking.pickupDate,
              booking.returnDate
            );

            dates = [...dates, ...rangeDates];
          });

          setBlockedDates(dates);
        }
      } catch (error) {
        console.log(error.response?.data?.message || error.message);
      }
    };

    if (id) {
      fetchBookedDates();
    }
  }, [id, axios]);

  return car ? (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-16">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-6 text-gray-500 cursor-pointer"
      >
        <img src={assets.arrow_icon} alt="" className="rotate-180 opacity-65" />
        Back to all cars
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2"
        >
          <motion.img
            initial={{ scale: 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            src={car.image}
            alt={`${car.brand} ${car.model}`}
            className="w-full h-auto md:max-h-100 object-cover rounded-xl mb-6 shadow-md"
          />

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div>
              <h1 className="text-3xl font-bold">
                {car.brand} {car.model}
              </h1>
              <p className="text-gray-500 text-lg">
                {car.category} • {car.year}
              </p>
            </div>

            <hr className="border-borderColor my-6" />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                {
                  icon: assets.users_icon,
                  text: `${car.seating_capacity} Seats`,
                },
                { icon: assets.fuel_icon, text: car.fuel_type },
                { icon: assets.car_icon, text: car.transmission },
                { icon: assets.location_icon, text: car.location },
              ].map(({ icon, text }) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  key={text}
                  className="flex flex-col items-center bg-light p-4 rounded-lg"
                >
                  <img src={icon} alt="" className="h-5 mb-2" />
                  {text}
                </motion.div>
              ))}
            </div>

            <div>
              <h1 className="text-xl font-medium mb-3">Description</h1>
              <p className="text-gray-500">{car.description}</p>
            </div>

            <div>
              <h1 className="text-xl font-medium mb-3">Features</h1>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  "AC",
                  "Bluetooth",
                  "Comfortable Seats",
                  "Clean Interior",
                  "Local Trip Friendly",
                ].map((item) => (
                  <li key={item} className="flex items-center text-gray-500">
                    <img src={assets.check_icon} className="h-4 mr-2" alt="" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          onSubmit={handleSubmit}
          className="shadow-lg h-max sticky top-18 rounded-xl p-6 space-y-6 text-gray-500"
        >
          <p className="flex items-center justify-between text-2xl text-gray-800 font-semibold">
            {currency}
            {Number(car.pricePerDay || 0).toLocaleString()}
            <span className="text-base text-gray-400 font-normal">
              per day
            </span>
          </p>

          <hr className="border-borderColor my-6" />

          <div className="text-xs bg-red-50 text-red-600 p-3 rounded-lg">
            Sold out/booked dates are disabled in the calendar.
          </div>

          <div className="flex flex-col gap-2">
            <label>Pickup Date</label>
            <DatePicker
              selected={pickupDate ? new Date(pickupDate) : null}
              onChange={(date) => {
                setPickupDate(formatDate(date));
                setReturnDate("");
              }}
              excludeDates={blockedDates}
              minDate={new Date()}
              placeholderText="Select pickup date"
              className="border border-borderColor px-3 py-2 rounded-lg w-full"
              dateFormat="yyyy-MM-dd"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label>Return Date</label>
            <DatePicker
              selected={returnDate ? new Date(returnDate) : null}
              onChange={(date) => setReturnDate(formatDate(date))}
              excludeDates={blockedDates}
              minDate={pickupDate ? new Date(pickupDate) : new Date()}
              placeholderText="Select return date"
              className="border border-borderColor px-3 py-2 rounded-lg w-full"
              dateFormat="yyyy-MM-dd"
              required
            />
          </div>

          <button className="w-full bg-primary hover:bg-primary-dull transition-all py-3 font-medium text-white rounded-xl cursor-pointer">
            Book Now
          </button>

          <p className="text-center text-sm">
            No credit card required to reserve
          </p>
        </motion.form>
      </div>
    </div>
  ) : (
    <Loader />
  );
};

export default CarDetails;