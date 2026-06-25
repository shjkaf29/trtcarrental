import express from "express";
import {
  initiatePayment,
  paymentSuccess,
  paymentFail,
  paymentCancel,
  paymentIPN,
} from "../controllers/paymentController.js";
import { protect } from "../middleware/auth.js";

const paymentRouter = express.Router();

paymentRouter.post("/initiate", protect, initiatePayment);

paymentRouter.post("/success/:bookingId", paymentSuccess);
paymentRouter.post("/fail/:bookingId", paymentFail);
paymentRouter.post("/cancel/:bookingId", paymentCancel);
paymentRouter.post("/ipn", paymentIPN);

export default paymentRouter;