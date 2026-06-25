import User from "../models/User.js";
import Car from "../models/Car.js";
import Booking from "../models/Booking.js";

export const getAdminDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({});
    const totalOwners = await User.countDocuments({ role: "owner" });
    const totalCustomers = await User.countDocuments({ role: "user" });
    const totalCars = await Car.countDocuments({});
    const availableCars = await Car.countDocuments({ isAvailable: true });
    const totalBookings = await Booking.countDocuments({});
    const pendingBookings = await Booking.countDocuments({ status: "pending" });
    const confirmedBookings = await Booking.countDocuments({
      status: "confirmed",
    });
    const cancelledBookings = await Booking.countDocuments({
      status: "cancelled",
    });
    const paidBookings = await Booking.countDocuments({
      paymentStatus: "paid",
    });

    const revenueData = await Booking.aggregate([
      { $match: { paymentStatus: "paid" } },
      { $group: { _id: null, totalRevenue: { $sum: "$price" } } },
    ]);

    const totalRevenue = revenueData[0]?.totalRevenue || 0;

    const recentBookings = await Booking.find({})
      .populate("car")
      .populate("user", "-password")
      .populate("owner", "-password")
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalOwners,
        totalCustomers,
        totalCars,
        availableCars,
        totalBookings,
        pendingBookings,
        confirmedBookings,
        cancelledBookings,
        paidBookings,
        totalRevenue,
        recentBookings,
      },
    });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select("-password").sort({
      createdAt: -1,
    });

    res.json({ success: true, users });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

export const getAllCars = async (req, res) => {
  try {
    const cars = await Car.find({})
      .populate("owner", "name email role")
      .sort({ createdAt: -1 });

    res.json({ success: true, cars });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({})
      .populate("car")
      .populate("user", "-password")
      .populate("owner", "-password")
      .sort({ createdAt: -1 });

    res.json({ success: true, bookings });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

export const updateUserRole = async (req, res) => {
  try {
    const { userId, role } = req.body;

    if (!["user", "owner", "admin"].includes(role)) {
      return res.json({ success: false, message: "Invalid role" });
    }

    await User.findByIdAndUpdate(userId, { role });

    res.json({ success: true, message: "User role updated" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

export const updateBookingStatus = async (req, res) => {
  try {
    const { bookingId, status } = req.body;

    if (!["pending", "confirmed", "cancelled"].includes(status)) {
      return res.json({ success: false, message: "Invalid booking status" });
    }

    await Booking.findByIdAndUpdate(bookingId, { status });

    res.json({ success: true, message: "Booking status updated" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

export const toggleCarAvailabilityByAdmin = async (req, res) => {
  try {
    const { carId } = req.body;

    const car = await Car.findById(carId);

    if (!car) {
      return res.json({ success: false, message: "Car not found" });
    }

    car.isAvailable = !car.isAvailable;
    await car.save();

    res.json({ success: true, message: "Car availability updated" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

export const deleteCarByAdmin = async (req, res) => {
  try {
    const { carId } = req.params;

    await Booking.deleteMany({ car: carId });
    await Car.findByIdAndDelete(carId);

    res.json({ success: true, message: "Car and related bookings deleted" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

export const deleteUserByAdmin = async (req, res) => {
  try {
    const { userId } = req.params;

    const cars = await Car.find({ owner: userId }).select("_id");
    const carIds = cars.map((car) => car._id);

    await Booking.deleteMany({
      $or: [{ user: userId }, { owner: userId }, { car: { $in: carIds } }],
    });

    await Car.deleteMany({ owner: userId });
    await User.findByIdAndDelete(userId);

    res.json({
      success: true,
      message: "User, owned cars, and related bookings deleted",
    });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};