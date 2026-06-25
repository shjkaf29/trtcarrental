import express from "express";
import {
  getAdminDashboard,
  getAllUsers,
  getAllCars,
  getAllBookings,
  updateUserRole,
  updateBookingStatus,
  toggleCarAvailabilityByAdmin,
  deleteCarByAdmin,
  deleteUserByAdmin,
} from "../controllers/adminController.js";
import { protect } from "../middleware/auth.js";

const adminRouter = express.Router();

const adminOnly = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.json({ success: false, message: "Admin access only" });
  }

  next();
};

adminRouter.get("/dashboard", protect, adminOnly, getAdminDashboard);
adminRouter.get("/users", protect, adminOnly, getAllUsers);
adminRouter.get("/cars", protect, adminOnly, getAllCars);
adminRouter.get("/bookings", protect, adminOnly, getAllBookings);

adminRouter.post("/user/role", protect, adminOnly, updateUserRole);
adminRouter.post(
  "/booking/status",
  protect,
  adminOnly,
  updateBookingStatus
);
adminRouter.post(
  "/car/toggle",
  protect,
  adminOnly,
  toggleCarAvailabilityByAdmin
);

adminRouter.delete("/car/:carId", protect, adminOnly, deleteCarByAdmin);
adminRouter.delete("/user/:userId", protect, adminOnly, deleteUserByAdmin);

export default adminRouter;