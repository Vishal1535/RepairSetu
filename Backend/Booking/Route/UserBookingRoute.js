
import express from "express";

import {
  createBooking,
  getMyBookings,
  getBookingDetails,
  cancelBooking,
  acceptMechanicPrice,
} from "../Controller/UserBookingController.js";

import { isAuthorized } from "../../middleware/isAuthorized.js";

const UserBookingRoutes = express.Router();

UserBookingRoutes.use(isAuthorized);

// Create Booking
UserBookingRoutes.post("/user/Booking/create", createBooking);

// Get All Booking History
UserBookingRoutes.get("/user/Booking/my-bookings", getMyBookings);

// Get Single Booking Details
UserBookingRoutes.get("/user/Booking/:bookingId", getBookingDetails);

// Cancel Booking
UserBookingRoutes.put(
  "/user/Booking/cancel/:bookingId",
  cancelBooking
);

// Accept Mechanic Price
UserBookingRoutes.put(
  "/user/Booking/accept-price/:bookingId",
  acceptMechanicPrice
);

export default UserBookingRoutes;
