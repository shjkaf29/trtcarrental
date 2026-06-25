import express from "express";

import { protect } from "../middleware/auth.js";

import {
  addCar,
  changeRoleToOwner,
  deleteCar,
  getDashboardData,
  getOwnerCars,
  toggleCarAvailability,
  updateUserImage,
} from "../controllers/ownerController.js";

import upload from "../middleware/multer.js";

const ownerRouter = express.Router();

// Change role to owner
ownerRouter.post(
  "/change-role",
  protect,
  changeRoleToOwner
);

// Add new car
ownerRouter.post(
  "/add-car",
  protect,
  upload.single("image"),
  addCar
);

// Get owner cars
ownerRouter.get(
  "/cars",
  protect,
  getOwnerCars
);

// Toggle availability
ownerRouter.post(
  "/toggle-car",
  protect,
  toggleCarAvailability
);

// Delete car
ownerRouter.post(
  "/delete-car",
  protect,
  deleteCar
);

// Dashboard data
ownerRouter.get(
  "/dashboard",
  protect,
  getDashboardData
);

// Update profile image
ownerRouter.post(
  "/update-image",
  protect,
  upload.single("image"),
  updateUserImage
);

export default ownerRouter;