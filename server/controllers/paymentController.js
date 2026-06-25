import SSLCommerzPayment from "sslcommerz-lts";
import Booking from "../models/Booking.js";

const store_id = process.env.STORE_ID;
const store_passwd = process.env.STORE_PASSWORD;
const is_live = process.env.IS_LIVE === "true";

export const initiatePayment = async (req, res) => {
  try {
    const { bookingId } = req.body;
    const userId = req.user._id;

    const booking = await Booking.findById(bookingId)
      .populate("user")
      .populate("car");

    if (!booking) {
      return res.json({ success: false, message: "Booking not found" });
    }

    if (booking.user._id.toString() !== userId.toString()) {
      return res.json({ success: false, message: "Unauthorized" });
    }

    if (booking.paymentStatus === "paid") {
      return res.json({ success: false, message: "Booking already paid" });
    }

    const transactionId = `TRT_${booking._id}_${Date.now()}`;

    booking.transactionId = transactionId;
    await booking.save();

    const data = {
      total_amount: booking.price,
      currency: "BDT",
      tran_id: transactionId,

      success_url: `${process.env.SERVER_URL}/api/payments/success/${booking._id}`,
      fail_url: `${process.env.SERVER_URL}/api/payments/fail/${booking._id}`,
      cancel_url: `${process.env.SERVER_URL}/api/payments/cancel/${booking._id}`,
      ipn_url: `${process.env.SERVER_URL}/api/payments/ipn`,

      shipping_method: "NO",
      product_name: `${booking.car.brand} ${booking.car.model} Rental`,
      product_category: "Car Rental",
      product_profile: "service",

      cus_name: booking.user.name || "Customer",
      cus_email: booking.user.email || "customer@example.com",
      cus_add1: "Bangladesh",
      cus_add2: "Bangladesh",
      cus_city: "Rajshahi",
      cus_state: "Rajshahi",
      cus_postcode: "6000",
      cus_country: "Bangladesh",
      cus_phone: booking.user.phone || "01700000000",
      cus_fax: "01700000000",

      ship_name: booking.user.name || "Customer",
      ship_add1: "Bangladesh",
      ship_add2: "Bangladesh",
      ship_city: "Rajshahi",
      ship_state: "Rajshahi",
      ship_postcode: "6000",
      ship_country: "Bangladesh",
    };

    const sslcz = new SSLCommerzPayment(store_id, store_passwd, is_live);
    const apiResponse = await sslcz.init(data);

    if (apiResponse?.GatewayPageURL) {
      return res.json({
        success: true,
        url: apiResponse.GatewayPageURL,
      });
    }

    res.json({
      success: false,
      message: "Payment gateway session failed",
    });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

export const paymentSuccess = async (req, res) => {
  try {
    const { bookingId } = req.params;

    await Booking.findByIdAndUpdate(bookingId, {
      paymentStatus: "paid",
      status: "confirmed",
    });

    res.redirect(`${process.env.CLIENT_URL}/my-bookings?payment=success`);
  } catch (error) {
    console.log(error.message);
    res.redirect(`${process.env.CLIENT_URL}/my-bookings?payment=error`);
  }
};

export const paymentFail = async (req, res) => {
  try {
    const { bookingId } = req.params;

    await Booking.findByIdAndUpdate(bookingId, {
      paymentStatus: "failed",
    });

    res.redirect(`${process.env.CLIENT_URL}/my-bookings?payment=failed`);
  } catch (error) {
    console.log(error.message);
    res.redirect(`${process.env.CLIENT_URL}/my-bookings?payment=error`);
  }
};

export const paymentCancel = async (req, res) => {
  try {
    const { bookingId } = req.params;

    await Booking.findByIdAndUpdate(bookingId, {
      paymentStatus: "cancelled",
    });

    res.redirect(`${process.env.CLIENT_URL}/my-bookings?payment=cancelled`);
  } catch (error) {
    console.log(error.message);
    res.redirect(`${process.env.CLIENT_URL}/my-bookings?payment=error`);
  }
};

export const paymentIPN = async (req, res) => {
  try {
    console.log("SSLCommerz IPN:", req.body);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false });
  }
};