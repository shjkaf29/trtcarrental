import express from "express";

import {
  getCars,
  getUserData,
  loginUser,
  registerUser,
  verifyOtp,
  forgotPassword,
  resetPassword,
} from "../controllers/userController.js";

import { protect } from "../middleware/auth.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.post("/verify-otp", verifyOtp);

userRouter.post("/forgot-password", forgotPassword);
userRouter.post("/reset-password", resetPassword);

userRouter.get("/data", protect, getUserData);
userRouter.get("/cars", getCars);

export default userRouter;